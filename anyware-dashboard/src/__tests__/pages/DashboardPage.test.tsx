import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '@testing-library/react'
import DashboardPage from '../../pages/DashboardPage/DashboardPage'

const mockNavigate = vi.fn()
vi.mock('react-router-dom', () => ({
  useNavigate: () => mockNavigate,
}))

const mockDispatch = vi.fn()
const mockUseAppSelector = vi.fn()

vi.mock('../../store/hooks', () => ({
  useAppDispatch: () => mockDispatch,
  useAppSelector: (selector: any) => mockUseAppSelector(selector),
}))

vi.mock('../../store/slices/announcementsSlice', () => ({
  fetchAnnouncements: vi.fn(),
}))

vi.mock('../../store/slices/quizzesSlice', () => ({
  fetchQuizzes: vi.fn(),
}))

describe('DashboardPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    
    Object.defineProperty(window, 'localStorage', {
      value: {
        getItem: vi.fn(() => JSON.stringify({ name: 'Test User' })),
        setItem: vi.fn(),
        removeItem: vi.fn(),
        clear: vi.fn(),
      },
      writable: true,
    })
    
    mockUseAppSelector.mockReturnValue({
      announcements: [],
      quizzes: [],
      loading: false,
    })
  })

  it('should render welcome message with user name', () => {
    render(<DashboardPage />)
    
    const welcomeText = screen.getByText('Welcome Test User,')
    expect(welcomeText).toBeInTheDocument()
  })

  it('should render exams time card', () => {
    render(<DashboardPage />)
    
    const examsTitle = screen.getByText('EXAMS TIME')
    expect(examsTitle).toBeInTheDocument()
  })

  it('should render announcements section', () => {
    render(<DashboardPage />)
    
    const announcementsTitle = screen.getByText('Announcements')
    expect(announcementsTitle).toBeInTheDocument()
  })

  it('should render what\'s due section', () => {
    render(<DashboardPage />)
    
    const whatsDueTitle = screen.getByText('What\'s due')
    expect(whatsDueTitle).toBeInTheDocument()
  })

  it('should show no announcements message when empty', () => {
    render(<DashboardPage />)
    
    const noAnnouncementsText = screen.getByText('No announcements yet')
    expect(noAnnouncementsText).toBeInTheDocument()
  })

  it('should show no upcoming quizzes message when empty', () => {
    render(<DashboardPage />)
    
    const noQuizzesText = screen.getByText('No upcoming quizzes')
    expect(noQuizzesText).toBeInTheDocument()
  })

  it('should show loading spinner when announcements are loading', () => {
    mockUseAppSelector.mockReturnValue({
      announcements: [],
      quizzes: [],
      loading: true,
    })
    
    render(<DashboardPage />)
    
    const loadingElements = document.querySelectorAll('[role="progressbar"]')
    expect(loadingElements.length).toBeGreaterThan(0)
  })
})
