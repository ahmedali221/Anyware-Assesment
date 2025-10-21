// Simple tests for LanguageSwitcher component
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '../../test/utils'
import LanguageSwitcher from '../../components/LanguageSwitcher'

// Mock react-i18next
const mockI18n = {
  changeLanguage: vi.fn(),
  language: 'en',
}

vi.mock('react-i18next', () => ({
  useTranslation: () => ({
    i18n: mockI18n,
  }),
}))

describe('LanguageSwitcher', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('should render English button', () => {
    render(<LanguageSwitcher />)
    
    const enButton = screen.getByText('EN')
    expect(enButton).toBeInTheDocument()
  })

  it('should render Arabic button', () => {
    render(<LanguageSwitcher />)
    
    const arButton = screen.getByText('AR')
    expect(arButton).toBeInTheDocument()
  })

  it('should highlight English button when language is English', () => {
    mockI18n.language = 'en'
    
    render(<LanguageSwitcher />)
    
    const enButton = screen.getByText('EN')
    expect(enButton).toHaveClass('MuiButton-contained')
  })

  it('should highlight Arabic button when language is Arabic', () => {
    mockI18n.language = 'ar'
    
    render(<LanguageSwitcher />)
    
    const arButton = screen.getByText('AR')
    expect(arButton).toHaveClass('MuiButton-contained')
  })

  it('should call changeLanguage when English button is clicked', () => {
    render(<LanguageSwitcher />)
    
    const enButton = screen.getByText('EN')
    fireEvent.click(enButton)
    
    expect(mockI18n.changeLanguage).toHaveBeenCalledWith('en')
  })

  it('should call changeLanguage when Arabic button is clicked', () => {
    render(<LanguageSwitcher />)
    
    const arButton = screen.getByText('AR')
    fireEvent.click(arButton)
    
    expect(mockI18n.changeLanguage).toHaveBeenCalledWith('ar')
  })
})
