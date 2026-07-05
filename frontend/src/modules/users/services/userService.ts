import api from "../../../shared/lib/axios";
import type { UserProfile } from "../types";

export const userService = {
  getAll: async (): Promise<UserProfile[]> => {
    const { data } = await api.get<UserProfile[]>("/users");
    return data;
  },
  getById: async (id: string): Promise<UserProfile> => {
    const { data } = await api.get<UserProfile>(`/users/${id}`);
    return data;
  },
  update: async (id: string, updates: Partial<UserProfile>): Promise<UserProfile> => {
    const { data } = await api.patch<UserProfile>(`/users/${id}`, updates);
    return data;
  },
};
