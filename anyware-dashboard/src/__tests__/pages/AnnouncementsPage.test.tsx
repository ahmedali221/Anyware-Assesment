// Simple tests for AnnouncementsPage component
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import AnnouncementsPage from '../../pages/AnnouncementsPage/AnnouncementsPage'

// Mock the store hooks
const mockDispatch = vi.fn()
const mockUseAppSelector = vi.fn()

vi.mock('../../store/hooks', () => ({
  useAppDispatch: () => mockDispatch,
  useAppSelector: (selector: any) => mockUseAppSelector(selector),
}))

// Mock the announcements slice
vi.mock('../../store/slices/announcementsSlice', () => ({
  fetchAnnouncements: vi.fn(),
  createAnnouncement: vi.fn(),
  updateAnnouncement: vi.fn(),
  deleteAnnouncement: vi.fn(),
}))

describe('AnnouncementsPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    
    // Default mock values
    mockUseAppSelector.mockReturnValue({
      user: { _id: '1', name: 'Test User' },
      announcements: [],
      loading: false,
      error: null,
    })
  })

  it('should render announcements page title', () => {
    render(<AnnouncementsPage />)
    
    const title = screen.getByText('Announcements')
    expect(title).toBeInTheDocument()
  })

  it('should show create announcement button', () => {
    render(<AnnouncementsPage />)
    
    const createButtons = screen.getAllByText('Create Announcement')
    expect(createButtons).toHaveLength(2) // There are 2 buttons with this text
    expect(createButtons[0]).toBeInTheDocument()
  })

  it('should show refresh button', () => {
    render(<AnnouncementsPage />)
    
    const refreshButton = screen.getByText('Refresh')
    expect(refreshButton).toBeInTheDocument()
  })

  it('should show no announcements message when empty', () => {
    render(<AnnouncementsPage />)
    
    const noAnnouncementsText = screen.getByText('No announcements yet')
    expect(noAnnouncementsText).toBeInTheDocument()
  })

  it('should show loading spinner when loading', () => {
    mockUseAppSelector.mockReturnValue({
      user: { _id: '1', name: 'Test User' },
      announcements: [],
      loading: true,
      error: null,
    })
    
    render(<AnnouncementsPage />)
    
    const loadingElement = document.querySelector('[role="progressbar"]')
    expect(loadingElement).toBeInTheDocument()
  })

  it('should show error message when there is an error', () => {
    mockUseAppSelector.mockReturnValue({
      user: { _id: '1', name: 'Test User' },
      announcements: [],
      loading: false,
      error: 'Failed to load announcements',
    })
    
    render(<AnnouncementsPage />)
    
    const errorMessage = screen.getByText('Failed to load announcements')
    expect(errorMessage).toBeInTheDocument()
  })

  it('should call dispatch when refresh is clicked', () => {
    render(<AnnouncementsPage />)
    
    const refreshButton = screen.getByText('Refresh')
    fireEvent.click(refreshButton)
    
    expect(mockDispatch).toHaveBeenCalled()
  })
})

