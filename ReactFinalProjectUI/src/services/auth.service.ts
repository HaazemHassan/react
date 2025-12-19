import { api } from './api.service';
import {type LoginRequest,type RegisterRequest, type AuthResponse } from '../types/auth.types';

class AuthService {
  async login(credentials: LoginRequest): Promise<AuthResponse> {
    const response = await api.post<AuthResponse>('/Auth/Login', credentials);
    this.setAuthData(response.data);
    return response.data;
  }

  async register(userData: RegisterRequest): Promise<void> {
    await api.post('/Auth/register', userData);
  }

  async logout(): Promise<void> {
    const token = localStorage.getItem('token');
    const refreshToken = localStorage.getItem('refreshToken');

    if (token && refreshToken) {
      try {
        await api.post('/Auth/revoke-refresh-token', { token, refreshToken });
      } catch (error) {
        console.error('Error revoking refresh token:', error);
      }
    }

    this.clearAuthData();
  }

  private setAuthData(authData: AuthResponse): void {
    localStorage.setItem('token', authData.token);
    localStorage.setItem('refreshToken', authData.refreshToken);
    localStorage.setItem('user', JSON.stringify({
      id: authData.id,
      email: authData.email,
      firstName: authData.firstName,
      lastName: authData.lastName,
    }));
  }

  private clearAuthData(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('refreshToken');
    localStorage.removeItem('user');
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('token');
  }

  getCurrentUser(): { id: string; email: string; firstName: string; lastName: string } | null {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }
}

export const authService = new AuthService();
