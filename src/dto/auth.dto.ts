export interface LoginRequest {
  username: string;
  password: string;
};

export interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  role: string;
};

export interface SignUpRequest {
  username: string;
  password: string;
  name: string;
};

export interface RefreshRequest {
  refreshToken: string;
};

export interface RefreshResponse {
  accessToken: string;
  refreshToken: string;
};

export interface LogoutRequest {
  refreshToken: string;
};

