import js from "@eslint/js"
import globals from "globals"
import { defineConfig, globalIgnores } from "eslint/config"

export default defineConfig([
    globalIgnores([
        "node_modules/",
        "dist/",
        "extension/js/vendor/",
        "extension/css/vendor/",
        "docs/"
    ]),
    {
        files: ["**/*.js", "**/*.mjs"],
        plugins: { js },
        extends: ["js/recommended"]
    },
    {
        // Extension code: classic (non-module) content scripts and pages.
        files: ["extension/**/*.js"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "script",
            globals: {
                ...globals.browser,
                ...globals.webextensions,
                ...globals.jquery,
                // Classes shared across content scripts (same isolated world).
                AES: "readonly",
                AESMenu: "readonly",
                Notifications: "readonly",
                Notification: "readonly",
                Validation: "readonly"
            }
        },
        rules: {
            // The classes above are defined in one file and used from others.
            "no-redeclare": ["error", { builtinGlobals: false }],
            "no-unused-vars": ["error", {
                varsIgnorePattern: "^(AES|AESMenu|Notifications|Notification|Validation)$",
                args: "none"
            }]
        }
    },
    {
        // Legacy content scripts predate the lint setup and rely on implicit
        // globals shared between scripts in the same isolated world. They are
        // being ported incrementally (see modules/); hold new code to the
        // full standard, but don't fail the build on legacy patterns.
        files: ["extension/content_*.js", "extension/options.js"],
        rules: {
            "no-undef": "off",
            "no-unused-vars": "off",
            "no-unreachable": "warn",
            "no-useless-assignment": "warn",
            "no-cond-assign": "warn",
            "no-case-declarations": "warn",
            "no-empty": "warn"
        }
    },
    {
        // Node-based tooling: config files, scripts, and tests.
        files: ["*.js", "*.mjs", "scripts/**/*.mjs", "tests/**/*.js"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module",
            globals: {
                ...globals.node
            }
        }
    },
    {
        files: ["tests/**/*.js"],
        languageOptions: {
            globals: {
                ...globals.browser
            }
        }
    }
])
