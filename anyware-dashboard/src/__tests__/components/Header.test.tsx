// Simple tests for Header component
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '../../test/utils'
import Header from '../../components/Header'

// Mock the store hooks
const mockDispatch = vi.fn()
const mockUseAppSelector = vi.fn()

vi.mock('../../store/hooks', () => ({
  useAppDispatch: () => mockDispatch,
  useAppSelector: (selector: any) => mockUseAppSelector(selector),
}))

// Mock the auth slice
vi.mock('../../store/slices/authSlice', () => ({
  logoutUser: vi.fn(),
}))

// Mock SearchBar component
vi.mock('../../components/SearchBar', () => ({
  default: () => <div data-testid="search-bar">Search Bar</div>,
}))

describe('Header', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    
    // Default mock values
    mockUseAppSelector.mockReturnValue({
      user: { name: 'Test User', email: 'test@example.com' },
    })
  })

  it('should render dashboard title', () => {
    render(<Header />)
    
    const title = screen.getByText('Anyware Dashboard')
    expect(title).toBeInTheDocument()
  })

  it('should render search bar', () => {
    render(<Header />)
    
    const searchBar = screen.getByTestId('search-bar')
    expect(searchBar).toBeInTheDocument()
  })

  it('should render user avatar', () => {
    render(<Header />)
    
    const avatar = screen.getByLabelText('account of current user')
    expect(avatar).toBeInTheDocument()
  })

  it('should show user name in avatar when available', () => {
    render(<Header />)
    
    const avatar = screen.getByText('T') // First letter of "Test User"
    expect(avatar).toBeInTheDocument()
  })

  it('should open menu when avatar is clicked', () => {
    render(<Header />)
    
    const avatar = screen.getByLabelText('account of current user')
    fireEvent.click(avatar)
    
    const userMenu = screen.getByText('Test User')
    expect(userMenu).toBeInTheDocument()
  })

  it('should show user email in menu', () => {
    render(<Header />)
    
    const avatar = screen.getByLabelText('account of current user')
    fireEvent.click(avatar)
    
    const userEmail = screen.getByText('test@example.com')
    expect(userEmail).toBeInTheDocument()
  })

  it('should show logout option in menu', () => {
    render(<Header />)
    
    const avatar = screen.getByLabelText('account of current user')
    fireEvent.click(avatar)
    
    const logoutOption = screen.getByText('Logout')
    expect(logoutOption).toBeInTheDocument()
  })

  it('should handle logout when logout is clicked', async () => {
    mockDispatch.mockResolvedValue({ unwrap: () => Promise.resolve() })
    
    render(<Header />)
    
    const avatar = screen.getByLabelText('account of current user')
    fireEvent.click(avatar)
    
    const logoutOption = screen.getByText('Logout')
    fireEvent.click(logoutOption)
    
    expect(mockDispatch).toHaveBeenCalled()
  })
})
