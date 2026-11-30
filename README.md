# 博客模板

一个使用 Next.js 的静态博客。以 `_content/settings.yml` 管理站点名、两组品牌字符下标、SEO、栏目、导航、特殊页和首页设置；相册清单使用 YAML；文章和特殊页使用 Markdown。文件系统是唯一内容管理方式。编辑 YAML、Markdown 或本地媒体后重新构建。

## 启动和部署

需要 Node.js 20.9 或更高版本。

```sh
npm ci
npm run dev
```

打开 <http://localhost:3000>。执行 `npm run build` 后，将 `out/` 部署到支持 HTML 静态导出的托管服务。预览构建文件可运行：

```sh
python -m http.server 4173 --bind 127.0.0.1 --directory out
```
正式部署时，配置静态托管把 `/posts` 等无扩展名的路由映射到对应的 `.html` 文件，并为未知路径返回 `404.html`。Nginx 可在 `server` 配置中添加以下规则；将 `root` 改为实际 `out/` 目录：

Python 简易服务器按文件路径服务，不会把无扩展名路由映射到 HTML；可通过 `http://127.0.0.1:4173/posts/hello-world.html` 等带扩展名地址预览内容。
```nginx
server {
    listen 80;
    server_name blog.example.com;
    root /srv/blog/out;
    index index.html;

    location / {
        try_files $uri $uri.html $uri/ =404;
    }

    error_page 404 /404.html;
}
```

`$uri.html` 使 `/posts/hello-world` 命中 `posts/hello-world.html`；`error_page` 将未知路径交给静态 404 页面。

## 内容文件

| 路径                            | 内容                                                                                                        |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `_content/settings.yml`         | 站名、品牌颜色下标、`seo.siteUrl`、图标、Open Graph、栏目名、首页选项、页脚和导航                           |
| `_posts/<slug>.md`              | 带 YAML frontmatter 的文章。填写 `title`、`date`；`tags`、`excerpt`、`author`、`coverImage`、`ogImage` 可选 |
| `_content/pages/<slug>.md`      | 带 frontmatter 的特殊页；slug 需在 `settings.yml` 的 `pages` 列表声明，链接路径为 `/pages/<slug>`           |
| `_content/galleries/<slug>.yml` | 相册的 `order`、`name`、`description`、`images` 和可选 `featuring`；省略封面时取第一张图                    |
| `public/assets/`                | 站点媒体目录；Markdown/frontmatter 与 YAML 中用 `/assets/...` 引用                                          |

slug 仅用小写 ASCII 字母、数字和连字符。可以直接编写 Markdown，或执行 `npm run newpost -- "My first post"` 创建文章骨架。相册和特殊页分别是 YAML 与 Markdown 文件，不需要 CMS 或数据库。政策页等新增特殊页面也加入 `pages` 并添加匹配的 Markdown。

`seo.siteUrl` 填站点的 HTTP(S) origin（如 `https://blog.example.com`，不要带子路径），才会生成 canonical 和 `og:url`。`blogName.varient1` 对应深蓝、`varient2` 对应薄荷色，高亮下标从 0 起；前者优先。`quote.mode: static` 使用 `quote.text`；`hitokoto` 在构建时请求一言，超时或响应失败时回退到静态文本。

## 示例壁纸

- `jebeld17_6027284922.png`：由 [jebeld17](https://www.flickr.com/photos/64718148@N06/6027284922/) 创作，采用 Linux Mint Rebecca 随附的[署名记录](https://github.com/392781/mint-backgrounds/blob/main/mint-backgrounds/rebecca/Credits_rebecca)所注明的 [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/)。用于首页、分享图、文章和相册。
- `wallpaper_8_2560x1600.jpg`、`wallpaper_1_2560x1600.jpg`：由 Dean Herbert 创作，来自 [peppy/wallpapers](https://github.com/peppy/wallpapers)，采用 [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/)。用于首页与相册；商业站点请替换这两张图片。

所有壁纸均按原版文件复制，部分文件仅重命名，未转换格式。

首页和示例作者头像使用 [DiceBear Shapes](https://www.dicebear.com/styles/shapes/)，许可为 [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)，已保存为本地 SVG。

## Waline 评论

默认不配置 Waline 服务，因此评论组件不显示。要启用时，复制 `.env.example` 为本地 `.env`，设置 `NEXT_PUBLIC_WALINE_SERVER_URL` 为公开可访问的 Waline 服务 URL，并重新构建。Next 静态构建会将此变量内联到前端代码；真正的数据库密码或令牌只应设置在 Waline 服务端环境，不应放入 `NEXT_PUBLIC_*` 变量。

文章和相册的评论按 `/posts/<slug>`、`/gallery/<slug>` 页面路径区分；特殊页面不加载 Waline。

## 可选字体

因版权原因，仓库不提供这个字体，如果需要更好效果，请手动下载方正兰亭特黑长字体，子集化后放进去。

确认许可允许网页嵌入后，将子集 WOFF2 文件及引用它们的 CSS 放到 `public/fonts/fzlan/`，CSS 使用字体族 `FZLanTingHei-HN-GBK`，并命名为 `result.css`。布局会加载 `/fonts/fzlan/result.css`。该目录已被 Git 忽略，字体需本机提供；没有字体文件时会回退到 MiSans。
