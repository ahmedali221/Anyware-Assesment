// Simple topic service - placeholder implementation
import api from '../services/api'

class TopicService {
  private baseUrl = '/topics'

  async getTopics() {
    try {
      const response = await api.get(this.baseUrl)
      return response.data.data?.topics || []
    } catch (error) {
      console.error('Failed to fetch topics:', error)
      throw new Error('Failed to fetch topics')
    }
  }
}

export const topicService = new TopicService()
export default topicService