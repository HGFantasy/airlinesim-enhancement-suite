import { describe, it, expect } from "vitest"
import { loadExtensionScript } from "./load-extension-script.js"

const { AES } = loadExtensionScript("extension/helpers.js", ["AES"])

describe("AES.formatDateString", () => {
    it("formats a compact date string", () => {
        expect(AES.formatDateString("20240524")).toBe("2024-05-24")
    })

    it("returns undefined for empty input", () => {
        expect(AES.formatDateString("")).toBeUndefined()
    })

    it("returns an error string for invalid input", () => {
        expect(AES.formatDateString("banana")).toMatch(/^error:/)
        expect(AES.formatDateString("202405")).toMatch(/^error:/)
    })
})

describe("AES.formatDateStringWeek", () => {
    it("formats a week date string", () => {
        expect(AES.formatDateStringWeek("212024")).toBe("21/2024")
    })

    it("returns an error string for invalid input", () => {
        expect(AES.formatDateStringWeek("21")).toMatch(/^error:/)
    })
})

describe("AES.getDateDiff", () => {
    it("returns the difference between two dates in days", () => {
        expect(AES.getDateDiff(["20240524", "20240520"])).toBe(4)
        expect(AES.getDateDiff(["20240520", "20240524"])).toBe(-4)
    })
})

describe("AES.cleanInteger", () => {
    it("cleans currency strings", () => {
        expect(AES.cleanInteger("2.000 AS$")).toBe(2000)
        expect(AES.cleanInteger("-2,000 AS$")).toBe(-2000)
        expect(AES.cleanInteger("256")).toBe(256)
    })
})

describe("AES.getServerName", () => {
    it("derives the server name from the hostname", () => {
        expect(AES.getServerName()).toBe("xp")
    })
})

describe("AES.formatCurrency", () => {
    it("marks positive values as good", () => {
        const el = AES.formatCurrency(1500)
        expect(el.querySelector(".good")).not.toBeNull()
        expect(el.textContent).toContain("AS$")
    })

    it("marks negative values as bad and strips the minus sign", () => {
        const el = AES.formatCurrency(-1500)
        expect(el.querySelector(".bad")).not.toBeNull()
        expect(el.textContent).not.toContain("--")
    })

    it("right-aligns when requested", () => {
        const el = AES.formatCurrency(100, "right")
        expect(el.className).toContain("aes-text-right")
    })
})
