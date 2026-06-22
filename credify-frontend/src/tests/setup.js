/**
 * Vitest global test setup.
 * Runs before every test file.
 */
import '@testing-library/jest-dom'

// ── Mock localStorage ─────────────────────────────────────────────────────────
const localStorageMock = (() => {
  let store = {}
  return {
    getItem:    (k)    => store[k] ?? null,
    setItem:    (k, v) => { store[k] = String(v) },
    removeItem: (k)    => { delete store[k] },
    clear:      ()     => { store = {} },
    get length()       { return Object.keys(store).length },
    key:        (i)    => Object.keys(store)[i] ?? null,
  }
})()

Object.defineProperty(global, 'localStorage',  { value: localStorageMock, writable: true })
Object.defineProperty(global, 'sessionStorage', { value: localStorageMock, writable: true })

// ── Mock window.matchMedia ────────────────────────────────────────────────────
Object.defineProperty(global, 'matchMedia', {
  writable: true,
  value: (query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => {},
  }),
})

// ── Mock IntersectionObserver ─────────────────────────────────────────────────
global.IntersectionObserver = class {
  constructor() {}
  observe()    {}
  unobserve()  {}
  disconnect() {}
}

// ── Mock ResizeObserver ───────────────────────────────────────────────────────
global.ResizeObserver = class {
  constructor() {}
  observe()    {}
  unobserve()  {}
  disconnect() {}
}

// ── Mock navigator.clipboard ──────────────────────────────────────────────────
Object.defineProperty(global.navigator, 'clipboard', {
  value: {
    writeText: vi.fn().mockResolvedValue(undefined),
    readText:  vi.fn().mockResolvedValue(''),
  },
  writable: true,
})

// ── Silence console.error in tests (optional) ─────────────────────────────────
// Uncomment if test output is noisy with React warnings:
// const originalConsoleError = console.error
// beforeAll(() => { console.error = () => {} })
// afterAll(() => { console.error = originalConsoleError })
