import api from './api';

interface User {
  _id: string;
  id?: string;
  name: string;
  email: string;
  role?: string;
  createdAt?: string;
  updatedAt?: string;
}

interface AuthResponse {
  status: string;
  message?: string;
  data: {
    user: User;
    token?: string;
  };
}

class AuthService {
  private baseUrl = '/users';

  async autoLogin(): Promise<{ user: User; token: string }> {
    try {
      const response = await api.post<AuthResponse>(`${this.baseUrl}/auto-login`);
      
      if (response.data.data.user && response.data.data.token) {
        return {
          user: response.data.data.user,
          token: response.data.data.token
        };
      }
      
      throw new Error('Invalid response from auto-login');
    } catch (error) {
      console.error('Auto-login error:', error);
      throw error;
    }
  }

  async getCurrentUser(): Promise<User> {
    try {
      const response = await api.get<AuthResponse>(`${this.baseUrl}/me`);
      return response.data.data.user;
    } catch (error) {
      console.error('Get current user error:', error);
      throw error;
    }
  }

  async login(email: string, password: string): Promise<{ user: User; token: string }> {
    try {
      const response = await api.post<AuthResponse>(`${this.baseUrl}/login`, {
        email,
        password
      });
      
      if (response.data.data.user && response.data.data.token) {
        return {
          user: response.data.data.user,
          token: response.data.data.token
        };
      }
      
      throw new Error('Invalid response from login');
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }

  async logout(): Promise<void> {
    try {
      await api.post(`${this.baseUrl}/logout`);
    } catch (error) {
      console.error('Logout error:', error);
    }
  }

  setToken(token: string): void {
    localStorage.setItem('token', token);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  clearToken(): void {
    localStorage.removeItem('token');
  }

  setUser(user: User): void {
    localStorage.setItem('user', JSON.stringify(user));
  }

  getUser(): User | null {
    const user = localStorage.getItem('user');
    if (user) {
      try {
        return JSON.parse(user);
      } catch (error) {
        console.error('Error parsing user from localStorage:', error);
        return null;
      }
    }
    return null;
  }

  clearUser(): void {
    localStorage.removeItem('user');
  }
}

export const authService = new AuthService();
export default authService;


