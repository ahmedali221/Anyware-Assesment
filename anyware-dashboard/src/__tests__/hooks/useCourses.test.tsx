import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { useCourses } from '../../hooks/useCourses'

const mockGetCourses = vi.fn()

vi.mock('../../services/courseService', () => ({
  courseService: {
    getCourses: mockGetCourses,
  },
}))

describe('useCourses', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should start with empty courses array', async () => {
    mockGetCourses.mockResolvedValue([])
    
    const { result } = renderHook(() => useCourses())
    
    await waitFor(() => {
      expect(result.current.courses).toEqual([])
      expect(result.current.loading).toBe(false)
      expect(result.current.error).toBeNull()
    })
  })

  it('should fetch courses on mount', async () => {
    const mockCourses = [
      { _id: '1', title: 'Course 1' },
      { _id: '2', title: 'Course 2' },
    ]
    mockGetCourses.mockResolvedValue(mockCourses)
    
    const { result } = renderHook(() => useCourses())
    
    await waitFor(() => {
      expect(result.current.courses).toEqual(mockCourses)
    })
  })

  it('should handle errors when fetching courses', async () => {
    mockGetCourses.mockRejectedValue(new Error('Network error'))
    
    const { result } = renderHook(() => useCourses())
    
    await waitFor(() => {
      expect(result.current.error).toBe('Failed to fetch courses')
    })
  })

  it('should set loading to true while fetching', async () => {
    let resolvePromise: (value: any) => void
    const promise = new Promise((resolve) => {
      resolvePromise = resolve
    })
    mockGetCourses.mockReturnValue(promise)
    
    const { result } = renderHook(() => useCourses())
    
    expect(result.current.loading).toBe(true)
    
    resolvePromise!([])
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
  })
})

