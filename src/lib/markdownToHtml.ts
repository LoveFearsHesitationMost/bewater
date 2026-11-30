import rehypeExpressiveCode from "rehype-expressive-code"
import rehypeRaw from "rehype-raw"
import rehypeSanitize from "rehype-sanitize"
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

  // Convert to HTML through full pipeline
  const result = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeSanitize, { clobberPrefix: "" })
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
