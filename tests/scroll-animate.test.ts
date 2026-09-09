import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'

const scrollAnimate = {
  beforeMount(el: HTMLElement, binding: { arg?: string, value?: string }) {
    const triggerAnimation = () => {
      el.classList.add('animate')
    }

    let delay = ''

    if (binding.arg) {
      delay = binding.arg
    } else if (binding.value) {
      delay = binding.value
    }

    if (delay) {
      el.style.animationDelay = delay
    }

    const isInViewport = () => {
      const rect = el.getBoundingClientRect()
      return (
        rect.top >= 0
        && rect.left >= 0
        && rect.bottom
        <= (window.innerHeight || document.documentElement.clientHeight)
        && rect.right
        <= (window.innerWidth || document.documentElement.clientWidth)
      )
    }

    if (isInViewport()) {
      triggerAnimation()
    } else {
      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              triggerAnimation()
              obs.unobserve(entry.target)
            }
          })
        },
        { threshold: 0.5 }
      )

      observer.observe(el)
    }
  }
}

describe('scroll-animate directive', () => {
  let mockGetBoundingClientRect: ReturnType<typeof vi.fn>

  beforeEach(() => {
    vi.useFakeTimers()

    mockGetBoundingClientRect = vi.fn().mockReturnValue({
      top: 100,
      left: 0,
      bottom: 200,
      right: 300,
      width: 300,
      height: 100,
      x: 0,
      y: 100,
      toJSON: () => ''
    })

    vi.stubGlobal('window', {
      innerHeight: 800,
      innerWidth: 1200,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn()
    })
    vi.stubGlobal('document', {
      documentElement: {
        clientHeight: 800,
        clientWidth: 1200
      },
      createElement: vi.fn().mockImplementation(() => {
        const mockEl = {
          tagName: 'DIV',
          getBoundingClientRect: mockGetBoundingClientRect,
          classList: {
            add: vi.fn(),
            remove: vi.fn(),
            contains: vi.fn().mockReturnValue(false)
          },
          style: {} as CSSStyleDeclaration
        }
        return mockEl
      }),
      querySelector: vi.fn()
    })
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.restoreAllMocks()
  })

  it('adds animation class when element is in viewport', () => {
    mockGetBoundingClientRect.mockReturnValue({
      top: 100,
      left: 0,
      bottom: 300,
      right: 300,
      width: 300,
      height: 200,
      x: 0,
      y: 100,
      toJSON: () => ''
    })

    const el = document.createElement('div')
    const binding = { arg: undefined, value: undefined }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    scrollAnimate.beforeMount!(el as any, binding as any)

    expect(el.classList.add).toHaveBeenCalledWith('animate')
  })

  it('does not add animation class when element is not in viewport', () => {
    mockGetBoundingClientRect.mockReturnValue({
      top: 1000,
      left: 0,
      bottom: 1200,
      right: 300,
      width: 300,
      height: 200,
      x: 0,
      y: 1000,
      toJSON: () => ''
    })

    const observeSpy = vi.fn()

    class MockIntersectionObserver {
      observe = observeSpy

      unobserve = vi.fn()

      disconnect = vi.fn()
    }

    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver as any)

    const el = document.createElement('div')
    const binding = { arg: undefined, value: undefined }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    scrollAnimate.beforeMount!(el as any, binding as any)

    expect(el.classList.add).not.toHaveBeenCalled()
    expect(observeSpy).toHaveBeenCalled()
  })

  it('applies animation delay from directive argument', () => {
    mockGetBoundingClientRect.mockReturnValue({
      top: 100,
      left: 0,
      bottom: 300,
      right: 300,
      width: 300,
      height: 200,
      x: 0,
      y: 100,
      toJSON: () => ''
    })

    const el = document.createElement('div')
    const binding = { arg: '400ms', value: undefined }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    scrollAnimate.beforeMount!(el as any, binding as any)

    expect(el.style.animationDelay).toBe('400ms')
    expect(el.classList.add).toHaveBeenCalledWith('animate')
  })

  it('applies animation delay from directive value', () => {
    mockGetBoundingClientRect.mockReturnValue({
      top: 100,
      left: 0,
      bottom: 300,
      right: 300,
      width: 300,
      height: 200,
      x: 0,
      y: 100,
      toJSON: () => ''
    })

    const el = document.createElement('div')
    const binding = { arg: undefined, value: '200ms' }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    scrollAnimate.beforeMount!(el as any, binding as any)

    expect(el.style.animationDelay).toBe('200ms')
    expect(el.classList.add).toHaveBeenCalledWith('animate')
  })

  it('prefers directive argument over value for delay', () => {
    mockGetBoundingClientRect.mockReturnValue({
      top: 100,
      left: 0,
      bottom: 300,
      right: 300,
      width: 300,
      height: 200,
      x: 0,
      y: 100,
      toJSON: () => ''
    })

    const el = document.createElement('div')
    const binding = { arg: '500ms', value: '200ms' }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    scrollAnimate.beforeMount!(el as any, binding as any)

    expect(el.style.animationDelay).toBe('500ms')
  })

  it('does not apply delay when no delay is provided', () => {
    mockGetBoundingClientRect.mockReturnValue({
      top: 100,
      left: 0,
      bottom: 300,
      right: 300,
      width: 300,
      height: 200,
      x: 0,
      y: 100,
      toJSON: () => ''
    })

    const el = document.createElement('div')
    const binding = { arg: undefined, value: undefined }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    scrollAnimate.beforeMount!(el as any, binding as any)

    expect(el.style.animationDelay).toBeUndefined()
  })

  it('triggers IntersectionObserver when element is out of viewport', () => {
    mockGetBoundingClientRect.mockReturnValue({
      top: 1000,
      left: 0,
      bottom: 1200,
      right: 300,
      width: 300,
      height: 200,
      x: 0,
      y: 1000,
      toJSON: () => ''
    })

    const observeSpy = vi.fn()

    class MockIntersectionObserver {
      observe = observeSpy

      unobserve = vi.fn()

      disconnect = vi.fn()
    }

    vi.stubGlobal('IntersectionObserver', MockIntersectionObserver as any)

    const el = document.createElement('div')
    const binding = { arg: undefined, value: undefined }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    scrollAnimate.beforeMount!(el as any, binding as any)

    expect(observeSpy).toHaveBeenCalled()
  })

  it('handles edge case where element is at the very bottom of viewport', () => {
    mockGetBoundingClientRect.mockReturnValue({
      top: 600,
      left: 0,
      bottom: 800,
      right: 300,
      width: 300,
      height: 200,
      x: 0,
      y: 600,
      toJSON: () => ''
    })

    const el = document.createElement('div')
    const binding = { arg: undefined, value: undefined }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    scrollAnimate.beforeMount!(el as any, binding as any)

    expect(el.classList.add).toHaveBeenCalledWith('animate')
  })

  it('handles element that extends beyond viewport horizontally', () => {
    mockGetBoundingClientRect.mockReturnValue({
      top: 100,
      left: 0,
      bottom: 300,
      right: 1500,
      width: 1500,
      height: 200,
      x: 0,
      y: 100,
      toJSON: () => ''
    })

    const el = document.createElement('div')
    const binding = { arg: undefined, value: undefined }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    scrollAnimate.beforeMount!(el as any, binding as any)

    expect(el.classList.add).not.toHaveBeenCalled()
  })
})
