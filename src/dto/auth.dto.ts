export interface LoginRequest {
  username: string;
  password: string;
};

export interface LoginResponse {
  accessToken: string;
  role: string;
};

export interface SignUpRequest {
  username: string;
  password: string;
  name: string;
};

export interface RefreshRequest {}

export interface RefreshResponse {
  accessToken: string;
}

export interface LogoutRequest {}

