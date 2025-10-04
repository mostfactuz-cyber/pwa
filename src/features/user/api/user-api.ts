import type {
  CreateUserRequest,
  UpdateUserRequest,
  UserResponse,
  DepartmentResponse,
  PaginatedResponse,
} from "../types";
import { http } from "../../../shared/configs/axios";

export const userApi = {
  // Get paginated users
  getUsers: async (
    params?: Record<string, unknown>
  ): Promise<PaginatedResponse<UserResponse>> => {
    const response = await http.get("/user", { params });
    return response.data;
  },

  // Get single user
  getUser: async (id: number): Promise<UserResponse> => {
    const response = await http.get(`/user/${id}`);
    return response.data;
  },

  // Create user
  createUser: async (
    data: CreateUserRequest
  ): Promise<{ message: string; user: UserResponse }> => {
    const response = await http.post("/user", {
      ...data,
      phone: +data.phone,
    });
    return response.data;
  },

  // Update user
  updateUser: async (
    id: number,
    data: UpdateUserRequest
  ): Promise<{ message: string; user: UserResponse }> => {
    const response = await http.patch(`/user/${id}`, {
      ...data,
      phone: data.phone ? +data.phone : undefined,
    });
    return response.data;
  },

  // Delete user
  deleteUser: async (id: number): Promise<{ message: string }> => {
    const response = await http.delete(`/user/${id}`);
    return response.data;
  },

  // Get departments for dropdown
  getDepartments: async (): Promise<DepartmentResponse[]> => {
    const response = await http.get("/department");
    return response.data;
  },

  // Get roles for dropdown
  getRoles: async (): Promise<{ id: number; name: string }[]> => {
    const response = await http.get("/role/list");
    return response.data;
  },
};
