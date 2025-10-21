// Simple tests for useQuizzes hook
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, act, waitFor } from '@testing-library/react'
import { useQuizzes } from '../../pages/QuizzesPage/hooks/useQuizzes'

// Mock the quiz service
vi.mock('../../pages/QuizzesPage/services/quizService', () => ({
  quizService: {
    getQuizzes: vi.fn(),
    createQuiz: vi.fn(),
    updateQuiz: vi.fn(),
    deleteQuiz: vi.fn(),
  },
}))

describe('useQuizzes', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should start with empty quizzes array', async () => {
    const mockQuizService = await import('../../pages/QuizzesPage/services/quizService')
    mockQuizService.quizService.getQuizzes.mockResolvedValue([])
    
    const { result } = renderHook(() => useQuizzes())
    
    await waitFor(() => {
      expect(result.current.quizzes).toEqual([])
      expect(result.current.loading).toBe(false)
      expect(result.current.error).toBeNull()
    })
  })

  it('should fetch quizzes on mount', async () => {
    const mockQuizService = await import('../../pages/QuizzesPage/services/quizService')
    const mockQuizzes = [
      { _id: '1', title: 'Test Quiz 1' },
      { _id: '2', title: 'Test Quiz 2' },
    ]
    mockQuizService.quizService.getQuizzes.mockResolvedValue(mockQuizzes)
    
    const { result } = renderHook(() => useQuizzes())
    
    await waitFor(() => {
      expect(result.current.quizzes).toEqual(mockQuizzes)
    })
  })

  it('should handle errors when fetching quizzes', async () => {
    const mockQuizService = await import('../../pages/QuizzesPage/services/quizService')
    mockQuizService.quizService.getQuizzes.mockRejectedValue(new Error('Network error'))
    
    const { result } = renderHook(() => useQuizzes())
    
    await waitFor(() => {
      expect(result.current.error).toBe('Failed to fetch quizzes')
    })
  })

  it('should set loading to true while fetching', async () => {
    const mockQuizService = await import('../../pages/QuizzesPage/services/quizService')
    let resolvePromise: (value: any) => void
    const promise = new Promise((resolve) => {
      resolvePromise = resolve
    })
    mockQuizService.quizService.getQuizzes.mockReturnValue(promise)
    
    const { result } = renderHook(() => useQuizzes())
    
    expect(result.current.loading).toBe(true)
    
    resolvePromise!([])
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
  })
})

