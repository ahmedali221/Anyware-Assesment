// Simple tests for useTopics hook
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { useTopics } from '../../hooks/useTopics'

// Mock the topic service
vi.mock('../../services/topicService', () => ({
  topicService: {
    getTopics: vi.fn(),
  },
}))

describe('useTopics', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should start with empty topics array', async () => {
    const mockTopicService = await import('../../services/topicService')
    mockTopicService.topicService.getTopics.mockResolvedValue([])
    
    const { result } = renderHook(() => useTopics())
    
    await waitFor(() => {
      expect(result.current.topics).toEqual([])
      expect(result.current.loading).toBe(false)
      expect(result.current.error).toBeNull()
    })
  })

  it('should fetch topics on mount', async () => {
    const mockTopicService = await import('../../services/topicService')
    const mockTopics = [
      { _id: '1', title: 'Topic 1' },
      { _id: '2', title: 'Topic 2' },
    ]
    mockTopicService.topicService.getTopics.mockResolvedValue(mockTopics)
    
    const { result } = renderHook(() => useTopics())
    
    await waitFor(() => {
      expect(result.current.topics).toEqual(mockTopics)
    })
  })

  it('should handle errors when fetching topics', async () => {
    const mockTopicService = await import('../../services/topicService')
    mockTopicService.topicService.getTopics.mockRejectedValue(new Error('Network error'))
    
    const { result } = renderHook(() => useTopics())
    
    await waitFor(() => {
      expect(result.current.error).toBe('Failed to fetch topics')
    })
  })

  it('should set loading to true while fetching', async () => {
    const mockTopicService = await import('../../services/topicService')
    let resolvePromise: (value: any) => void
    const promise = new Promise((resolve) => {
      resolvePromise = resolve
    })
    mockTopicService.topicService.getTopics.mockReturnValue(promise)
    
    const { result } = renderHook(() => useTopics())
    
    expect(result.current.loading).toBe(true)
    
    resolvePromise!([])
    await waitFor(() => {
      expect(result.current.loading).toBe(false)
    })
  })
})

