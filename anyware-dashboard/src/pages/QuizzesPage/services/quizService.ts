import api from '../../../services/api';
import type { 
  CreateQuizData, 
  UpdateQuizData
} from '../interfaces/quiz.interface';

class QuizService {
  private baseUrl = '/quizzes';

  async getQuizzes() {
    const response = await api.get(this.baseUrl);
    return response.data.data.quizzes || [];
  }

  async getQuizById(id: string) {
    const response = await api.get(`${this.baseUrl}/${id}`);
    return response.data.data.quiz || null;
  }

  async createQuiz(data: CreateQuizData) {
    const response = await api.post(this.baseUrl, data);
    return response.data.data.quiz;
  }

  async updateQuiz(id: string, data: UpdateQuizData) {
    const response = await api.put(`${this.baseUrl}/${id}`, data);
    return response.data.data.quiz;
  }

  async deleteQuiz(id: string) {
    await api.delete(`${this.baseUrl}/${id}`);
  }
}

export const quizService = new QuizService();
export default quizService;
