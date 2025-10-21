// Simple course service - placeholder implementation
import api from './api'

class CourseService {
  private baseUrl = '/courses'

  async getCourses() {
    try {
      const response = await api.get(this.baseUrl)
      return response.data.data?.courses || []
    } catch (error) {
      console.error('Failed to fetch courses:', error)
      throw new Error('Failed to fetch courses')
    }
  }
}

export const courseService = new CourseService()
export default courseService