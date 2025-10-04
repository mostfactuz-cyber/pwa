export interface UserResponse {
  id: number;
  fullName: string;
  email: string;
  phone: number;
  telegramUsername: string;
  department: {
    id: number;
    name: string;
  };
  roles: {
    id: number;
    name: string;
    code: string;
  }[];
  createdAt: string;
}

export interface UserListResponse {
  id: number;
  fullName: string;
  email: string;
}

export interface DepartmentResponse {
  id: number;
  name: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  meta: {
    itemsPerPage: number;
    totalItems: number;
    currentPage: number;
    totalPages: number;
    sortBy: string[][];
    searchBy: string[];
    search: string;
    select: string[];
    filter?: Record<string, string | string[]>;
  };
}


