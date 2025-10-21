// Simple course service - placeholder implementation
import api from './api'

export interface Course {
  _id: string;
  title: string;
  assignedUser: string;
  topics: string[];
  createdAt: string;
  updatedAt: string;
}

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

  async getCourseById(id: string) {
    try {
      const response = await api.get(`${this.baseUrl}/${id}`)
      return response.data.data?.course
    } catch (error) {
      console.error('Failed to fetch course:', error)
      throw new Error('Failed to fetch course')
    }
  }
}

export const courseService = new CourseService()
export default courseService