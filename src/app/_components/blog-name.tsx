import type { BlogNameConfig } from "@/interfaces/site-settings"

function highlightSet(indexes: number[]): Set<number> {
  return new Set(
    indexes.filter((index) => Number.isInteger(index) && index >= 0)
  )
}

export function BlogName({ config }: { config: BlogNameConfig }) {
  const varient1 = highlightSet(config.varient1)
  const varient2 = highlightSet(config.varient2)

  return (
    <>
      {Array.from(config.value).map((char, index) => {
        if (varient1.has(index)) {
          return (
            <span key={index} className="text-deep-blue">
              {char}
            </span>
          )
        }
        if (varient2.has(index)) {
          return (
            <span key={index} className="text-mint">
              {char}
            </span>
          )
        }
        return <span key={index}>{char}</span>
      })}
    </>
  )
}
