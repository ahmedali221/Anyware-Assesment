// Simple tests for authService
import { describe, it, expect, vi, beforeEach } from 'vitest'

// Mock axios completely
vi.mock('axios', () => ({
  default: {
    create: vi.fn(() => ({
      get: vi.fn(),
      post: vi.fn(),
    })),
  },
}))

// Mock the api module
vi.mock('../../services/api', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
  },
}))

describe('authService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    
    // Mock localStorage
    Object.defineProperty(window, 'localStorage', {
      value: {
        getItem: vi.fn(),
        setItem: vi.fn(),
        removeItem: vi.fn(),
        clear: vi.fn(),
      },
      writable: true,
    })
  })

  it('should import without errors', async () => {
    const authModule = await import('../../services/authService')
    expect(authModule.authService).toBeDefined()
  })

  it('should have required methods', async () => {
    const { authService } = await import('../../services/authService')
    expect(typeof authService.login).toBe('function')
    expect(typeof authService.logout).toBe('function')
    expect(typeof authService.setToken).toBe('function')
    expect(typeof authService.getToken).toBe('function')
  })
})
