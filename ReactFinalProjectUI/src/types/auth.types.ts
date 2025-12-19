export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  token: string;
  refreshToken: string;
  refreshTokenExpiration: string;
}

export interface RefreshTokenRequest {
  token: string;
  refreshToken: string;
}
