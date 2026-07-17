/**
 * Copies vendored third-party assets from node_modules into the extension.
 * The extension is loaded unpacked (no bundler), so runtime dependencies
 * must live inside the extension/ directory.
 */
import { copyFileSync, mkdirSync } from "node:fs"
import { resolve, dirname } from "node:path"
import { fileURLToPath } from "node:url"

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..")

const assets = [
    {
        from: "node_modules/jquery/dist/jquery.slim.min.js",
        to: "extension/js/vendor/jquery-3.7.1.slim.min.js"
    },
    {
        from: "node_modules/bootstrap/dist/css/bootstrap.min.css",
        to: "extension/css/vendor/bootstrap.min.css"
    }
]

for (const { from, to } of assets) {
    const source = resolve(repoRoot, from)
    const destination = resolve(repoRoot, to)
    mkdirSync(dirname(destination), { recursive: true })
    copyFileSync(source, destination)
    console.log(`Copied ${from} -> ${to}`)
}
