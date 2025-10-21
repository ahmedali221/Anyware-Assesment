// Simple tests for HomePage component
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '../../test/utils'
import HomePage from '../../pages/HomePage/HomePage'

// Mock the store hooks
const mockDispatch = vi.fn()
const mockUseAppSelector = vi.fn()
const mockNavigate = vi.fn()

vi.mock('../../store/hooks', () => ({
  useAppDispatch: () => mockDispatch,
  useAppSelector: (selector: any) => mockUseAppSelector(selector),
}))

// Mock the auth slice
vi.mock('../../store/slices/authSlice', () => ({
  loginUser: vi.fn(),
}))

// Mock react-router-dom
vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => mockNavigate,
  }
})

describe('HomePage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    // Default mock values
    mockUseAppSelector.mockReturnValue({
      isAuthenticated: false,
      loading: false,
    })
  })

  it('should render welcome message', () => {
    render(<HomePage />)
    
    const welcomeText = screen.getByText('Welcome to Anyware Software')
    expect(welcomeText).toBeInTheDocument()
  })

  it('should show login button', () => {
    render(<HomePage />)
    
    const loginButton = screen.getByText('Login')
    expect(loginButton).toBeInTheDocument()
  })

  it('should show loading when login is clicked', async () => {
    // Mock dispatch to return an object with unwrap method
    mockDispatch.mockReturnValue({
      unwrap: () => Promise.resolve()
    })

    render(<HomePage />)

    const loginButton = screen.getByText('Login')
    fireEvent.click(loginButton)

    await waitFor(() => {
      expect(screen.getByText('Loading...')).toBeInTheDocument()
    })
  })

  it('should redirect to dashboard when authenticated', () => {
    mockUseAppSelector.mockReturnValue({
      isAuthenticated: true,
      loading: false,
    })
    
    render(<HomePage />)
    
    expect(mockNavigate).toHaveBeenCalledWith('/dashboard', { replace: true })
  })

  it('should not render anything when loading', () => {
    mockUseAppSelector.mockReturnValue({
      isAuthenticated: false,
      loading: true,
    })
    
    const { container } = render(<HomePage />)
    expect(container.firstChild).toBeNull()
  })
})
