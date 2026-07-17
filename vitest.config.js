import { defineConfig } from "vitest/config"

export default defineConfig({
    test: {
        environment: "happy-dom",
        environmentOptions: {
            happyDOM: {
                // Content scripts expect an AirlineSim hostname.
                url: "https://xp.airlinesim.aero/app/enterprise/dashboard"
            }
        },
        include: ["tests/**/*.test.js"]
    }
})
