import rehypeExpressiveCode from "rehype-expressive-code"
import { visit } from "rehype-expressive-code/hast"
import type { Root as HtmlRoot } from "rehype-expressive-code/hast"
import rehypeRaw from "rehype-raw"
import rehypeSanitize from "rehype-sanitize"
import { defaultSchema } from "rehype-sanitize"
import rehypeStringify from "rehype-stringify"
import remarkParse from "remark-parse"
import rehypeCallouts from "rehype-callouts"
import remarkRehype from "remark-rehype"
import rehypeSlug from "rehype-slug-custom-id"
import rehypeAutolinkHeadings from "rehype-autolink-headings"
import remarkGfm from "remark-gfm"
import { unified } from "unified"
import rehypeFigure from "rehype-figure"
import { toc } from "mdast-util-toc"
import type { Root, List, ListItem, Link, Text } from "mdast"

export interface TocItem {
  id: string
  text: string
  depth: number
}

function extractTocItems(
  node: List | ListItem | undefined | null,
  depth = 1
): TocItem[] {
  if (!node) return []
  const items: TocItem[] = []

  if (node.type === "list") {
    for (const child of node.children) {
      items.push(...extractTocItems(child, depth))
    }
  } else if (node.type === "listItem") {
    const first = node.children[0]
    if (first?.type === "paragraph") {
      const link = first.children.find((c): c is Link => c.type === "link")
      if (link) {
        const text = link.children
          .filter((c): c is Text => c.type === "text")
          .map((c) => c.value)
          .join("")
        const id = link.url.replace(/^#/, "")
        items.push({ id, text, depth })
      }
    }
    const nestedList = node.children.find((c): c is List => c.type === "list")
    if (nestedList) {
      items.push(...extractTocItems(nestedList, depth + 1))
    }
  }

  return items
}

export default async function markdownToHtml(markdown: string) {
  // Parse markdown into AST and extract TOC
  const mdastProcessor = unified().use(remarkParse).use(remarkGfm)

  const mdast = mdastProcessor.parse(markdown)
  const root = await mdastProcessor.run(mdast)

  const tocResult = toc(root as Root, { tight: true })
  const tocItems: TocItem[] = extractTocItems(tocResult.map as List)

  // Rehype raw parsing rebuilds nodes and drops their Markdown-only metadata.
  const fenceMeta = new Map<number, string>()
  visit(root as Root, "code", (node) => {
    const offset = node.position?.start.offset
    if (offset !== undefined && node.meta) fenceMeta.set(offset, node.meta)
  })

  // Convert to HTML through full pipeline
  const result = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeSanitize, {
      ...defaultSchema,
      tagNames: [...(defaultSchema.tagNames ?? []), "u"],
      clobberPrefix: ""
    })
    .use(() => (tree: HtmlRoot) => {
      if (fenceMeta.size === 0) return
      visit(tree, "element", (node, _index, parent) => {
        if (
          node.tagName !== "code" ||
          parent?.type !== "element" ||
          parent.tagName !== "pre"
        )
          return
        const offset = node.position?.start.offset
        const meta = offset === undefined ? undefined : fenceMeta.get(offset)
        if (meta !== undefined) node.data = { ...node.data, meta }
      })
    })
    .use(rehypeCallouts)
    .use(rehypeExpressiveCode, { themes: ["houston"] })
    .use(rehypeSlug)
    .use(rehypeAutolinkHeadings)
    .use(rehypeFigure)
    .use(rehypeStringify)
    .process(markdown)

  return {
    html: result.toString(),
    toc: tocItems
  }
}
