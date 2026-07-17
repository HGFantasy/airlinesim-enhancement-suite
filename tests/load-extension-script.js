import { readFileSync } from "node:fs"
import { resolve, dirname } from "node:path"
import { fileURLToPath } from "node:url"

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..")

/**
 * Loads a classic (non-module) extension script and returns the requested
 * top-level bindings. The extension's content scripts are plain scripts, so
 * they cannot be imported as ES modules; this evaluates them in the current
 * (jsdom) realm instead.
 * @param {string} relativePath - path relative to the repo root, e.g. "extension/helpers.js"
 * @param {string[]} bindings - names of top-level classes/functions to return
 * @returns {object} the requested bindings by name
 */
export function loadExtensionScript(relativePath, bindings) {
    const source = readFileSync(resolve(repoRoot, relativePath), "utf8")
    const factory = new Function(`${source}; return { ${bindings.join(", ")} };`)

    return factory()
}
