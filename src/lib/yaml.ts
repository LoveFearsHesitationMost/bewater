import fs from "node:fs"
import { relative } from "node:path"
import yaml from "js-yaml"

export function readYamlFile(filePath: string): unknown {
  try {
    return yaml.load(fs.readFileSync(filePath, "utf8")) ?? {}
  } catch (cause) {
    const path = relative(process.cwd(), filePath).replaceAll("\\", "/")
    throw new Error(`${path}: ${String(cause)}`, { cause })
  }
}
