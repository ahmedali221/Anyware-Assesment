// Simple hook for courses
import { useState, useEffect } from 'react'
import { courseService } from '../services/courseService'

interface Course {
  _id: string
  title: string
}

export const useCourses = () => {
  const [courses, setCourses] = useState<Course[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const fetchCourses = async () => {
    setLoading(true)
    setError(null)
    
    try {
      const data = await courseService.getCourses()
      setCourses(data)
    } catch (err) {
      setError('Failed to fetch courses')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchCourses()
  }, [])

  return {
    courses,
    loading,
    error,
    fetchCourses,
  }
}
