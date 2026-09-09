import { describe, it, expect, vi, beforeEach, afterEach } from "vitest"
import {
  defaultConsent,
  cookieCategories,
  getConsentFromStorage,
  saveConsentToStorage,
  type CookieConsent,
} from "~/composables/useCookieConsent"

describe("cookie consent utilities", () => {
  const COOKIE_NAME = "cookie_consent"

  beforeEach(() => {
    vi.stubGlobal("import.meta", { client: true })
    vi.stubGlobal("localStorage", {
      getItem: vi.fn(),
      setItem: vi.fn(),
      removeItem: vi.fn(),
      clear: vi.fn(),
    })
  })

  afterEach(() => {
    vi.restoreAllMocks()
    vi.unstubAllGlobals()
  })

  describe("defaultConsent", () => {
    it("has necessary set to true", () => {
      expect(defaultConsent.necessary).toBe(true)
    })

    it("has all non-essential cookies disabled by default", () => {
      expect(defaultConsent.functional).toBe(false)
      expect(defaultConsent.analytics).toBe(false)
      expect(defaultConsent.marketing).toBe(false)
    })

    it("has null timestamp by default", () => {
      expect(defaultConsent.timestamp).toBe(null)
    })
  })

  describe("cookieCategories", () => {
    it("returns all four categories", () => {
      expect(cookieCategories).toHaveLength(4)
    })

    it("contains necessary category", () => {
      const necessary = cookieCategories.find((c) => c.id === "necessary")
      expect(necessary).toBeDefined()
      expect(necessary?.required).toBe(true)
      expect(necessary?.enabled).toBe(true)
    })

    it("contains functional category", () => {
      const functional = cookieCategories.find((c) => c.id === "functional")
      expect(functional).toBeDefined()
      expect(functional?.required).toBe(false)
      expect(functional?.enabled).toBe(false)
    })

    it("contains analytics category", () => {
      const analytics = cookieCategories.find((c) => c.id === "analytics")
      expect(analytics).toBeDefined()
      expect(analytics?.required).toBe(false)
      expect(analytics?.enabled).toBe(false)
    })

    it("contains marketing category", () => {
      const marketing = cookieCategories.find((c) => c.id === "marketing")
      expect(marketing).toBeDefined()
      expect(marketing?.required).toBe(false)
      expect(marketing?.enabled).toBe(false)
    })

    it("has descriptions for all categories", () => {
      cookieCategories.forEach((category) => {
        expect(category.description.length).toBeGreaterThan(0)
      })
    })
  })

  describe("getConsentFromStorage", () => {
    beforeEach(() => {
      vi.resetModules()
    })

    it("returns default consent when localStorage is empty", () => {
      vi.stubGlobal("import.meta", { client: true })
      vi.mocked(localStorage.getItem).mockReturnValue(null)

      const result = getConsentFromStorage()

      expect(result).toEqual(defaultConsent)
    })

    it("returns default consent when localStorage contains invalid JSON", () => {
      vi.stubGlobal("import.meta", { client: true })
      vi.mocked(localStorage.getItem).mockReturnValue("invalid-json")

      const result = getConsentFromStorage()

      expect(result).toEqual(defaultConsent)
    })

    it("returns default consent when not on client", () => {
      vi.stubGlobal("import.meta", { client: false })

      const result = getConsentFromStorage()

      expect(result).toEqual(defaultConsent)
    })
  })

  describe("saveConsentToStorage", () => {
    beforeEach(() => {
      vi.resetModules()
    })

    it("does nothing when not on client", () => {
      vi.stubGlobal("import.meta", { client: false })

      saveConsentToStorage(defaultConsent)

      expect(localStorage.setItem).not.toHaveBeenCalled()
    })
  })
})
