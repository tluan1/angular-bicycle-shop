export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message: string;
  errors?: { [key: string]: string };
}

export interface PaginationResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}
