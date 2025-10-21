// Simple tests for QuizCard component
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '../../test/utils'
import { QuizCard } from '../../pages/QuizzesPage/components/QuizCard'

describe('QuizCard', () => {
  const mockQuiz = {
    _id: '1',
    title: 'Test Quiz',
    description: 'This is a test quiz',
    course: { _id: 'course1', title: 'Test Course' },
    topics: [
      { _id: 'topic1', title: 'Topic 1' },
      { _id: 'topic2', title: 'Topic 2' },
    ],
    dueDate: '2024-12-31T23:59:59Z',
    createdAt: '2024-01-01T00:00:00Z',
  }

  const mockOnMenuClick = vi.fn()

  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should render quiz title', () => {
    render(<QuizCard quiz={mockQuiz} onMenuClick={mockOnMenuClick} />)
    
    const title = screen.getByText('Test Quiz')
    expect(title).toBeInTheDocument()
  })

  it('should render quiz description', () => {
    render(<QuizCard quiz={mockQuiz} onMenuClick={mockOnMenuClick} />)
    
    const description = screen.getByText('This is a test quiz')
    expect(description).toBeInTheDocument()
  })

  it('should render course name', () => {
    render(<QuizCard quiz={mockQuiz} onMenuClick={mockOnMenuClick} />)
    
    const courseName = screen.getByText('Test Course')
    expect(courseName).toBeInTheDocument()
  })

  it('should render topic count', () => {
    render(<QuizCard quiz={mockQuiz} onMenuClick={mockOnMenuClick} />)
    
    const topicCount = screen.getByText('2 topics')
    expect(topicCount).toBeInTheDocument()
  })

  it('should render due date', () => {
    render(<QuizCard quiz={mockQuiz} onMenuClick={mockOnMenuClick} />)
    
    const dueDate = screen.getByText(/Due:/)
    expect(dueDate).toBeInTheDocument()
  })

  it('should call onMenuClick when menu button is clicked', () => {
    render(<QuizCard quiz={mockQuiz} onMenuClick={mockOnMenuClick} />)
    
    const menuButton = screen.getByLabelText('more')
    fireEvent.click(menuButton)
    
    expect(mockOnMenuClick).toHaveBeenCalledWith(expect.any(Object), '1')
  })

  it('should show overdue text when quiz is overdue', () => {
    const overdueQuiz = {
      ...mockQuiz,
      dueDate: '2020-01-01T00:00:00Z', // Past date
    }
    
    render(<QuizCard quiz={overdueQuiz} onMenuClick={mockOnMenuClick} />)
    
    const overdueText = screen.getByText(/Overdue/)
    expect(overdueText).toBeInTheDocument()
  })

  it('should handle quiz without course', () => {
    const quizWithoutCourse = {
      ...mockQuiz,
      course: null,
    }
    
    render(<QuizCard quiz={quizWithoutCourse} onMenuClick={mockOnMenuClick} />)
    
    const noCourseText = screen.getByText('No Course')
    expect(noCourseText).toBeInTheDocument()
  })

  it('should handle quiz without topics', () => {
    const quizWithoutTopics = {
      ...mockQuiz,
      topics: [],
    }
    
    render(<QuizCard quiz={quizWithoutTopics} onMenuClick={mockOnMenuClick} />)
    
    const noTopicsText = screen.getByText('0 topics')
    expect(noTopicsText).toBeInTheDocument()
  })
})
