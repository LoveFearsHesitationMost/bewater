import markdownStyles from "./markdown-styles.module.css"
import "./callout-github-theme.css"
import clsx from "clsx"

type Props = {
  content: string
  className?: string
}

export function PostBody({ content, className }: Props) {
  return (
    <div data-transition className={clsx("max-w-2xl mx-auto", className)}>
      <div
        className={markdownStyles["markdown"]}
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </div>
  )
}
