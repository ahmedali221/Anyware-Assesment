// Simple tests for quizService
import { describe, it, expect, vi, beforeEach } from 'vitest'

// Mock the entire api module to prevent axios issues
vi.mock('../../../services/api', () => ({
  default: {
    get: vi.fn(),
    post: vi.fn(),
    put: vi.fn(),
    delete: vi.fn(),
  },
}))

// Mock the interfaces
vi.mock('../../pages/QuizzesPage/interfaces/quiz.interface', () => ({
  CreateQuizData: {},
  UpdateQuizData: {},
}))

describe('quizService', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should be able to import quizService', async () => {
    // Use dynamic import instead of require
    const quizServiceModule = await import('../../pages/QuizzesPage/services/quizService')
    
    expect(quizServiceModule.default).toBeDefined()
    expect(quizServiceModule.quizService).toBeDefined()
  })

  it('should have required methods', async () => {
    const quizServiceModule = await import('../../pages/QuizzesPage/services/quizService')
    const quizService = quizServiceModule.default
    
    expect(typeof quizService.getQuizzes).toBe('function')
    expect(typeof quizService.createQuiz).toBe('function')
    expect(typeof quizService.updateQuiz).toBe('function')
    expect(typeof quizService.deleteQuiz).toBe('function')
  })
})
