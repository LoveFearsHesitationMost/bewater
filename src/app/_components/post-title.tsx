import { ReactNode } from "react"

type Props = {
  children?: ReactNode
}

export function PostTitle({ children }: Props) {
  return (
    <h1 className="font-display text-display-hero text-4xl lg:text-8xl tracking-display text-text-primary leading-none mb-12 text-center md:text-left">
      {children}
    </h1>
  )
}
