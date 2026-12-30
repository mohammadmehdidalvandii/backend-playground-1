export interface LoginPayload {
  email: string;
  password: string;
}

export interface AuthUser {
  userId: number;
  email: string;
}

export interface LoginResponse {
  data: {
    accessToken: string;
    user: AuthUser;
  };
}