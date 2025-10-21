// Dashboard service for API calls and data management
export interface DashboardStats {
  totalCourses: number;
  activeQuizzes: number;
  announcements: number;
  averageGrade: number;
}

export interface RecentActivity {
  id: string;
  type: 'quiz' | 'announcement' | 'course';
  title: string;
  time: string;
  description: string;
}

export interface DashboardData {
  stats: DashboardStats;
  recentActivities: RecentActivity[];
}

class DashboardService {
  private baseUrl = '/api/dashboard';

  async getDashboardData(): Promise<DashboardData> {
    try {
      // Mock API call - replace with actual API endpoint
      const response = await fetch(`${this.baseUrl}/data`);
      if (!response.ok) {
        throw new Error('Failed to fetch dashboard data');
      }
      return await response.json();
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      // Return mock data for development
      return this.getMockData();
    }
  }

  private getMockData(): DashboardData {
    return {
      stats: {
        totalCourses: 8,
        activeQuizzes: 3,
        announcements: 5,
        averageGrade: 87.5
      },
      recentActivities: [
        {
          id: '1',
          type: 'quiz',
          title: 'Math Quiz - Chapter 5',
          time: '2 hours ago',
          description: 'New quiz assignment available'
        },
        {
          id: '2',
          type: 'announcement',
          title: 'Midterm Exam Schedule',
          time: '1 day ago',
          description: 'Important exam dates announced'
        },
        {
          id: '3',
          type: 'course',
          title: 'Advanced Mathematics',
          time: '2 days ago',
          description: 'New course material uploaded'
        }
      ]
    };
  }

  async refreshData(): Promise<DashboardData> {
    return this.getDashboardData();
  }
}

export const dashboardService = new DashboardService();




