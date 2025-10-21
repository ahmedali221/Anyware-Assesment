// Simple test utilities for rendering React components
import React from 'react'
import { render as rtlRender, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'

// Create a simple mock store for tests
const createMockStore = () => {
  return configureStore({
    reducer: {
      auth: (state = { user: null, isAuthenticated: false, loading: false }) => state,
      announcements: (state = { announcements: [], loading: false, error: null }) => state,
      quizzes: (state = { quizzes: [], loading: false, error: null }) => state,
      courses: (state = { courses: [], loading: false, error: null }) => state,
      topics: (state = { topics: [], loading: false, error: null }) => state,
    },
  })
}

// Simple wrapper for components that need router and redux
export function render(component: React.ReactElement, options?: { initialEntries?: string[] }) {
  const { initialEntries = ['/'] } = options || {}
  const store = createMockStore()
  
  return rtlRender(
    <Provider store={store}>
      <MemoryRouter initialEntries={initialEntries}>
        {component}
      </MemoryRouter>
    </Provider>
  )
}

// Export screen, fireEvent, and waitFor for convenience
export { screen, fireEvent, waitFor } from '@testing-library/react'

// Helper to create mock functions
export function createMockFunction() {
  return vi.fn()
}

// Helper to create mock data
export function createMockQuiz() {
  return {
    _id: '1',
    title: 'Test Quiz',
    description: 'Test Description',
    course: 'course1',
    topics: ['topic1'],
    dueDate: '2024-12-31T23:59:59Z',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z'
  }
}

export function createMockUser() {
  return {
    _id: '1',
    name: 'Test User',
    email: 'test@example.com',
    role: 'student'
  }
}
