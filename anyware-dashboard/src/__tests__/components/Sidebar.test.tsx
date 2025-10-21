// Simple tests for Sidebar component
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen } from '../../test/utils'
import Sidebar from '../../components/Sidebar'

describe('Sidebar', () => {
  it('should render dashboard title', () => {
    render(<Sidebar />)
    
    const title = screen.getByText('Anyware Dashboard')
    expect(title).toBeInTheDocument()
  })

  it('should render dashboard navigation item', () => {
    render(<Sidebar />)
    
    const dashboardItem = screen.getByText('Dashboard')
    expect(dashboardItem).toBeInTheDocument()
  })

  it('should render announcements navigation item', () => {
    render(<Sidebar />)
    
    const announcementsItem = screen.getByText('Announcements')
    expect(announcementsItem).toBeInTheDocument()
  })

  it('should render quizzes navigation item', () => {
    render(<Sidebar />)
    
    const quizzesItem = screen.getByText('Quizzes')
    expect(quizzesItem).toBeInTheDocument()
  })

  it('should render version number', () => {
    render(<Sidebar />)
    
    const version = screen.getByText('Version 1.0.0')
    expect(version).toBeInTheDocument()
  })

  it('should have correct links for navigation items', () => {
    render(<Sidebar />)
    
    const dashboardLink = screen.getByText('Dashboard').closest('a')
    expect(dashboardLink).toHaveAttribute('href', '/dashboard')
    
    const announcementsLink = screen.getByText('Announcements').closest('a')
    expect(announcementsLink).toHaveAttribute('href', '/announcements')
    
    const quizzesLink = screen.getByText('Quizzes').closest('a')
    expect(quizzesLink).toHaveAttribute('href', '/quizzes')
  })

  it('should render all navigation items', () => {
    render(<Sidebar />)
    
    const navigationItems = screen.getAllByRole('link')
    expect(navigationItems).toHaveLength(3) // Dashboard, Announcements, Quizzes
  })
})
