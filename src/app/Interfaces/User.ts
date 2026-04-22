export interface User {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  address?: string;
  role: 'user' | 'admin';
  createdAt: string; // Đổi từ Date sang string để khớp với JSON parse
}

export interface AuthResponse {
  token: string;
  user: User;
  message?: string;
}

export interface LoginRequest {
[x: string]: any;
  email: string;
  password: string;
}

export interface RegisterRequest {
  email: string;
  password: string;
  confirmPassword: string;
  fullName: string;
}

// THÊM CÁI NÀY ĐỂ FIX LỖI Ở AUTH SERVICE
export interface ApiResponse<T> {
  status: string;
  message: string;
  data: T;
}
