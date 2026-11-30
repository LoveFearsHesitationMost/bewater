---
title: 第一篇文章
date: "2026-01-01"
tags: [示例]
coverImage: /assets/blog/hello-world/jebeld17_6027284922.png
author:
  name: 示例作者
  picture: /assets/hello-world/icon.svg
---

## 开始写作

把 Markdown 文件放在 `_posts` 目录，重新构建即可发布。

## 语法示例

### 行内格式

**加粗**、*斜体*、***粗斜体***、~~删除线~~、`行内代码`。在符号前加反斜杠可以保留原样，例如 \*不渲染为斜体\*。

注音、下划线和上下标可使用行内 HTML：<ruby>汉<rp>（</rp><rt>hàn</rt><rp>）</rp>字<rp>（</rp><rt>zì</rt><rp>）</rp></ruby>、<u>带下划线的文字</u>、水的化学式是 H<sub>2</sub>O，平方可写成 x<sup>2</sup>。

### 标题、列表与引用

用 `##` 写二级标题，`###` 写三级标题，以此类推。文章主标题来自文件开头的 `title`。

- 无序列表第一项
  - 嵌套子项
- 无序列表第二项

1. 创建 Markdown 文件。
2. 添加标题和正文。
3. 重新构建站点。

- [x] 写好示例
- [ ] 发布自己的第一篇文章

> 这是一段引用。
>
> > 引用也可以嵌套。

> [!TIP]
> 修改内容后，运行 `npm run build` 生成新的静态页面。

### 链接、图片与分隔线

这是一个[站内链接](/pages/about)，也是一个[外部链接][markdown-guide]。GFM 还支持自动识别网址，例如 https://example.com/ 。

[markdown-guide]: https://www.markdownguide.org/

![本地壁纸示例](/assets/blog/hello-world/jebeld17_6027284922.png "示例文章封面")

---

### 表格与脚注

| 语法 | 对齐方式 | 示例 |
| :--- | :---: | ---: |
| `:---` | 左对齐 | 1 |
| `:---:` | 居中 | 10 |
| `---:` | 右对齐 | 100 |

需要补充出处时，可以用脚注。[^gfm]

[^gfm]: 表格、任务列表和自动链接是 GitHub Flavored Markdown（GFM）的扩展。

### 代码块

用三个反引号围住代码，开头注明语言即可获得语法高亮，例如 `js`：

```js
const title = "第一篇文章"
console.log(`你好，${title}！`)
```

使用 [Expressive Code](https://expressive-code.com/) 的语法获得 diff、行高亮等功能支持。

```ruby title="app/models/user.rb" {2}
class User < ActiveRecord::Base
  has_many :authored_posts, foreign_key: "author_id", class_name: "Post"
  has_many :edited_posts, foreign_key: "editor_id", class_name: "Post"
end
```