import api from '../../../services/api';
import type { 
  CreateAnnouncementData, 
  UpdateAnnouncementData
} from '../interfaces/announcement.interface';

class AnnouncementService {
  private baseUrl = '/announcements';

  async getAnnouncements() {
    const response = await api.get(this.baseUrl);
    return response.data.data.announcements || [];
  }

  async getAnnouncementById(id: string) {
    const response = await api.get(`${this.baseUrl}/${id}`);
    return response.data.data.announcement || null;
  }

  async createAnnouncement(data: CreateAnnouncementData) {
    const response = await api.post(this.baseUrl, data);
    return response.data.data.announcement;
  }

  async updateAnnouncement(id: string, data: UpdateAnnouncementData) {
    const response = await api.put(`${this.baseUrl}/${id}`, data);
    return response.data.data.announcement;
  }

  async deleteAnnouncement(id: string) {
    await api.delete(`${this.baseUrl}/${id}`);
  }
}

export const announcementService = new AnnouncementService();
export default announcementService;
