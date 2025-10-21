// Simple tests for QuizzesPage component
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '../../test/utils'
import QuizzesPage from '../../pages/QuizzesPage/QuizzesPage'

// Mock the store hooks
const mockDispatch = vi.fn()
const mockUseAppSelector = vi.fn()

vi.mock('../../store/hooks', () => ({
  useAppDispatch: () => mockDispatch,
  useAppSelector: (selector: any) => mockUseAppSelector(selector),
}))

// Mock the slices
vi.mock('../../store/slices/quizzesSlice', () => ({
  fetchQuizzes: vi.fn(),
  createQuiz: vi.fn(),
  updateQuiz: vi.fn(),
  deleteQuiz: vi.fn(),
}))

vi.mock('../../store/slices/coursesSlice', () => ({
  fetchCourses: vi.fn(),
}))

vi.mock('../../store/slices/topicsSlice', () => ({
  fetchTopics: vi.fn(),
}))

describe('QuizzesPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    
    // Default mock values for Redux state
    mockUseAppSelector.mockImplementation((selector) => {
      const state = {
        quizzes: {
          quizzes: [],
          loading: false,
          error: null,
        },
        courses: {
          courses: [],
          loading: false,
          error: null,
        },
        topics: {
          topics: [],
          loading: false,
          error: null,
        },
      }
      return selector(state)
    })
  })

  it('should render quizzes page title', () => {
    render(<QuizzesPage />)
    
    const title = screen.getByText('Quizzes')
    expect(title).toBeInTheDocument()
  })

  it('should show create quiz button', () => {
    render(<QuizzesPage />)
    
    const createButtons = screen.getAllByText('Create Quiz')
    expect(createButtons).toHaveLength(2) // There are 2 buttons with this text
    expect(createButtons[0]).toBeInTheDocument()
  })

  it('should show refresh button', () => {
    render(<QuizzesPage />)
    
    const refreshButton = screen.getByText('Refresh')
    expect(refreshButton).toBeInTheDocument()
  })

  it('should show no quizzes message when empty', () => {
    render(<QuizzesPage />)
    
    const noQuizzesText = screen.getByText('No quizzes yet')
    expect(noQuizzesText).toBeInTheDocument()
  })

  it('should show loading spinner when loading', () => {
    mockUseAppSelector.mockImplementation((selector) => {
      const state = {
        quizzes: {
          quizzes: [],
          loading: true,
          error: null,
        },
        courses: {
          courses: [],
          loading: false,
          error: null,
        },
        topics: {
          topics: [],
          loading: false,
          error: null,
        },
      }
      return selector(state)
    })
    
    render(<QuizzesPage />)
    
    const loadingElement = screen.getByRole('progressbar')
    expect(loadingElement).toBeInTheDocument()
  })

  it('should show error message when there is an error', () => {
    mockUseAppSelector.mockImplementation((selector) => {
      const state = {
        quizzes: {
          quizzes: [],
          loading: false,
          error: 'Failed to load quizzes',
        },
        courses: {
          courses: [],
          loading: false,
          error: null,
        },
        topics: {
          topics: [],
          loading: false,
          error: null,
        },
      }
      return selector(state)
    })
    
    render(<QuizzesPage />)
    
    const errorMessage = screen.getByText('Failed to load quizzes')
    expect(errorMessage).toBeInTheDocument()
  })

  it('should call fetchQuizzes when refresh is clicked', async () => {
    render(<QuizzesPage />)
    
    const refreshButton = screen.getByText('Refresh')
    fireEvent.click(refreshButton)
    
    await waitFor(() => {
      expect(mockDispatch).toHaveBeenCalled()
    })
  })
})

