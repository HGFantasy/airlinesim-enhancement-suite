/**
 * Packages the extension into dist/AES.vX.X.X.zip for release,
 * mirroring the AES.vX.X.X.zip naming used on the releases page.
 */
import { readFileSync, mkdirSync, rmSync } from "node:fs"
import { resolve, dirname } from "node:path"
import { fileURLToPath } from "node:url"
import { execFileSync } from "node:child_process"

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..")
const manifest = JSON.parse(readFileSync(resolve(repoRoot, "extension/manifest.json"), "utf8"))
const outDir = resolve(repoRoot, "dist")
const outFile = resolve(outDir, `AES.v${manifest.version}.zip`)

mkdirSync(outDir, { recursive: true })
rmSync(outFile, { force: true })
execFileSync("zip", ["-r", outFile, "."], { cwd: resolve(repoRoot, "extension"), stdio: "inherit" })
console.log(`\nPackaged ${outFile}`)
