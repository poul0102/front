export type LoginRequest = {
  username: string;
  password: string;
};

export type LoginResponse = {
  accessToken: string;
  refreshToken: string;
  role: string;
};

export type SignUpRequest = {
  username: string;
  password: string;
  name: string;
};
