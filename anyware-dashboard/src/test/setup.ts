import { vi } from 'vitest'
import '@testing-library/jest-dom'

const localStorageMock = {
  getItem: vi.fn(),
  setItem: vi.fn(),
  removeItem: vi.fn(),
  clear: vi.fn(),
}
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock
})

vi.mock('import.meta.env', () => ({
  VITE_API_URL: 'http://localhost:5000/api'
}))

global.console = {
  ...console,
  error: vi.fn(),
  warn: vi.fn(),
}
