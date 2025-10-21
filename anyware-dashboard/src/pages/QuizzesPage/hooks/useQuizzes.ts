// Simple hook for quizzes
import { useState, useEffect } from 'react'
import { quizService } from '../services/quizService'

interface Quiz {
  _id: string
  title: string
  description?: string
  questions?: any[]
}

export const useQuizzes = () => {
  const [quizzes, setQuizzes] = useState<Quiz[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchQuizzes = async () => {
    setLoading(true)
    setError(null)
    
    try {
      const data = await quizService.getQuizzes()
      setQuizzes(data)
    } catch (err) {
      setError('Failed to fetch quizzes')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchQuizzes()
  }, [])

  return {
    quizzes,
    loading,
    error,
    fetchQuizzes,
  }
}
