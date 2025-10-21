// Simple hook for topics
import { useState, useEffect } from 'react'
import { topicService } from '../services/topicService'

interface Topic {
  _id: string
  title: string
}

export const useTopics = () => {
  const [topics, setTopics] = useState<Topic[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchTopics = async () => {
    setLoading(true)
    setError(null)
    
    try {
      const data = await topicService.getTopics()
      setTopics(data)
    } catch (err) {
      setError('Failed to fetch topics')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchTopics()
  }, [])

  return {
    topics,
    loading,
    error,
    fetchTopics,
  }
}
