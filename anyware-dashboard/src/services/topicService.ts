// Simple topic service - placeholder implementation
import api from '../services/api'

export interface Topic {
  _id: string;
  title: string;
  course: string;
  createdAt: string;
  updatedAt: string;
}

class TopicService {
  private baseUrl = '/topics'

  async getTopics(courseId?: string) {
    try {
      const url = courseId ? `${this.baseUrl}?course=${courseId}` : this.baseUrl
      const response = await api.get(url)
      return response.data.data?.topics || []
    } catch (error) {
      console.error('Failed to fetch topics:', error)
      throw new Error('Failed to fetch topics')
    }
  }
}

export const topicService = new TopicService()
export default topicService