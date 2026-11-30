import fs from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const postsDir = path.join(__dirname, "..", "_posts")

const title = process.argv[2]
if (!title) {
  console.error("Usage: npm run newpost <title>")
  process.exit(1)
}

const slug = title
  .toLowerCase()
  .replace(/[^a-z0-9\s-]/g, "")
  .replace(/\s+/g, "-")
  .replace(/-+/g, "-")
  .replace(/^-|-$/g, "")

if (!slug) {
  console.error(
    "Use an ASCII filename slug or create the Markdown file directly."
  )
  process.exit(1)
}

const now = new Date().toISOString()

const template = `---
title: ${JSON.stringify(title)}
tags: []
excerpt: ""
coverImage: ""
date: "${now}"
author:
  name: ""
  picture: ""
ogImage:
  url: ""
---

Write your post content here.
`

const filePath = path.join(postsDir, `${slug}.md`)

if (fs.existsSync(filePath)) {
  console.error(`Error: ${slug}.md already exists.`)
  process.exit(1)
}

fs.mkdirSync(postsDir, { recursive: true })
fs.writeFileSync(filePath, template, "utf8")

console.log(`Created: _posts/${slug}.md`)
console.log(`\nFrontmatter template:\n`)
console.log(template)
