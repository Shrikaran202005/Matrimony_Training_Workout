export interface User {
  id: string;
  email: string;
  passwordHash: string;
  createdAt: string;
}

export interface AuthRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  token?: string;
  user?: Omit<User, 'passwordHash'>;
  error?: string;
}

export interface TokenPayload {
  userId: string;
  email: string;
}