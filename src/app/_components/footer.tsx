import Container from "@/app/_components/container"
import { getSiteSettings } from "@/lib/settings"
import { getYear } from "date-fns"

export function Footer() {
  const { blogName, copyrightHolder } = getSiteSettings()
  return (
    <footer
      data-transition
      className="border-t border-slate-image dark:bg-canvas"
    >
      <Container>
        <div className="py-20 flex flex-col lg:flex-row items-center">
          <h3 className="font-display text-display-md tracking-display text-text-primary leading-none text-center lg:text-left mb-10 lg:mb-0 lg:pr-4 lg:w-1/2">
            {blogName.value}
          </h3>
          <div className="font-mono">
            Copyright (c) {getYear(new Date())}{" "}
            {copyrightHolder || blogName.value}. All Rights Reserved.
          </div>
        </div>
      </Container>
    </footer>
  )
}

export default Footer
