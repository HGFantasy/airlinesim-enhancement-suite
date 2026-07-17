import { describe, it, expect, beforeEach } from "vitest"
import { loadExtensionScript } from "./load-extension-script.js"

const { Notification } = loadExtensionScript("extension/modules/notification.js", ["Notification"])

// notifications.js references the Notification class from notification.js at
// runtime; expose it the same way the browser does for classic scripts.
globalThis.Notification = Notification
const { Notifications } = loadExtensionScript("extension/modules/notifications.js", ["Notifications"])

describe("Notification", () => {
    it("creates a success notification by default", () => {
        const notification = new Notification("Saved")
        expect(notification.element.className).toBe("feedbackPanelSUCCESS")
        expect(notification.element.textContent).toContain("Saved")
    })

    it("creates a warning notification", () => {
        const notification = new Notification("Careful", { type: "warning" })
        expect(notification.element.className).toBe("feedbackPanelWARNING")
    })

    it("creates an error notification", () => {
        const notification = new Notification("Broken", { type: "error" })
        expect(notification.element.className).toBe("feedbackPanelERROR")
    })
})

describe("Notifications", () => {
    beforeEach(() => {
        document.body.innerHTML = `
            <nav class="as-navbar-main"></nav>
            <div class="container-fluid"></div>
        `
    })

    it("creates the feedback container when missing", () => {
        const notifications = new Notifications()
        expect(document.querySelector(".feedbackPanel")).toBe(notifications.container)
    })

    it("reuses an existing feedback container", () => {
        const existing = document.createElement("ul")
        existing.className = "feedbackPanel"
        document.querySelector(".container-fluid").prepend(existing)

        const notifications = new Notifications()
        expect(notifications.container).toBe(existing)
    })

    it("adds notifications to the container", () => {
        const notifications = new Notifications()
        notifications.add("The settings have been updated")
        expect(notifications.container.children).toHaveLength(1)
        expect(notifications.container.textContent).toContain("The settings have been updated")
    })
})
