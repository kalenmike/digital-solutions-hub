export interface CookieCategory {
  id: string
  name: string
  description: string
  required: boolean
  enabled: boolean
}

export interface CookieConsent {
  necessary: boolean
  analytics: boolean
  marketing: boolean
  functional: boolean
  timestamp: string | null
}

const COOKIE_NAME = "cookie_consent"
const COOKIE_DAYS = 365

export const defaultConsent: CookieConsent = {
  necessary: true,
  analytics: false,
  marketing: false,
  functional: false,
  timestamp: null,
}

export const cookieCategories: CookieCategory[] = [
  {
    id: "necessary",
    name: "Essential Cookies",
    description:
      "These cookies are necessary for the website to function and cannot be switched off in our systems. They are usually only set in response to actions made by you, such as setting your privacy preferences, logging in or filling in forms.",
    required: true,
    enabled: true,
  },
  {
    id: "functional",
    name: "Functional Cookies",
    description:
      "These cookies enable enhanced functionality and personalization, such as remembering your preferences, settings, and previous interactions. They may be set by us or third-party providers whose services we have integrated.",
    required: false,
    enabled: false,
  },
  {
    id: "analytics",
    name: "Analytics Cookies",
    description:
      "These cookies help us understand how visitors interact with our website by collecting and reporting information anonymously. They help us improve site performance and user experience.",
    required: false,
    enabled: false,
  },
  {
    id: "marketing",
    name: "Marketing Cookies",
    description:
      "These cookies are used to track visitors across websites. The intention is to display ads that are relevant and engaging for the individual user. They help us measure campaign effectiveness and target advertising.",
    required: false,
    enabled: false,
  },
]

export const getConsentFromStorage = (): CookieConsent => {
  if (import.meta.client) {
    const stored = localStorage.getItem(COOKIE_NAME)
    if (stored) {
      try {
        return JSON.parse(stored)
      } catch {
        return { ...defaultConsent }
      }
    }
  }
  return { ...defaultConsent }
}

export const saveConsentToStorage = (consent: CookieConsent): void => {
  if (import.meta.client) {
    localStorage.setItem(COOKIE_NAME, JSON.stringify(consent))
  }
}

export const useCookieConsent = () => {
  const consent = useState<CookieConsent>("cookie-consent", () => ({
    ...defaultConsent,
  }))
  const showBanner = useState("cookie-banner-show", () => false)
  const showModal = useState("cookie-modal-open", () => false)

  const getConsent = (): CookieConsent => {
    return getConsentFromStorage()
  }

  const saveConsent = (newConsent: CookieConsent) => {
    consent.value = {
      ...newConsent,
      timestamp: new Date().toISOString(),
    }

    if (import.meta.client) {
      const expires = new Date()
      expires.setTime(
        expires.getTime() + COOKIE_DAYS * 24 * 60 * 60 * 1000,
      )
      saveConsentToStorage(consent.value)
    }

    showBanner.value = false
  }

  const initConsent = () => {
    const stored = getConsent()
    if (!stored.timestamp) {
      showBanner.value = true
    }
    consent.value = stored
  }

  const acceptAll = () => {
    saveConsent({
      necessary: true,
      functional: true,
      analytics: true,
      marketing: true,
      timestamp: new Date().toISOString(),
    })
  }

  const rejectNonEssential = () => {
    saveConsent({
      necessary: true,
      functional: false,
      analytics: false,
      marketing: false,
      timestamp: new Date().toISOString(),
    })
  }

  const openPreferences = () => {
    showModal.value = true
  }

  const closePreferences = () => {
    showModal.value = false
  }

  const savePreferences = (preferences: {
    functional: boolean
    analytics: boolean
    marketing: boolean
  }) => {
    saveConsent({
      necessary: true,
      ...preferences,
      timestamp: new Date().toISOString(),
    })
  }

  return {
    consent,
    showBanner: useState("cookie-banner-show"),
    showModal,
    cookieCategories,
    initConsent,
    acceptAll,
    rejectNonEssential,
    openPreferences,
    closePreferences,
    savePreferences,
  }
}
