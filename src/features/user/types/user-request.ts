export interface CreateUserRequest {
  fullName: string;
  email: string;
  phone: number;
  telegramUsername: string;
  password: string;
  rolesIds: number[];
  departmentId: number;
}

export interface UpdateUserRequest {
  fullName?: string;
  email?: string;
  phone?: number;
  telegramUsername?: string;
  password?: string;
  rolesIds?: number[];
  departmentId?: number;
}
