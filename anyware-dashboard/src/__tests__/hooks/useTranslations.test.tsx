// Simple tests for useTranslations hook
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useTranslations } from '../../hooks/useTranslations'

// Mock react-i18next
const mockI18n = {
  changeLanguage: vi.fn(),
  language: 'en',
}

const mockT = vi.fn((key: string) => key)

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    t: mockT,
    i18n: mockI18n,
  }),
}))

describe('useTranslations', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should return translation function', () => {
    const { result } = renderHook(() => useTranslations())
    
    expect(result.current.t).toBe(mockT)
  })

  it('should return changeLanguage function', () => {
    const { result } = renderHook(() => useTranslations())
    
    expect(typeof result.current.changeLanguage).toBe('function')
  })

  it('should return current language', () => {
    const { result } = renderHook(() => useTranslations())
    
    expect(result.current.currentLanguage).toBe('en')
  })

  it('should call i18n.changeLanguage when changeLanguage is called', () => {
    const { result } = renderHook(() => useTranslations())
    
    act(() => {
      result.current.changeLanguage('ar')
    })
    
    expect(mockI18n.changeLanguage).toHaveBeenCalledWith('ar')
  })

  it('should translate keys correctly', () => {
    mockT.mockReturnValue('Hello World')
    
    const { result } = renderHook(() => useTranslations())
    
    const translation = result.current.t('hello')
    expect(translation).toBe('Hello World')
  })
})

