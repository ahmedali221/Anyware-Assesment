import { describe, it, expect, vi, beforeEach } from 'vitest'

vi.mock('axios', () => ({
  default: {
    create: vi.fn(() => ({
      get: vi.fn(),
      post: vi.fn(),
    })),
  },
}))

vi.mock('../../services/api', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
  },
}))

describe('authService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    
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
