import api from "../../../shared/lib/axios";
import type { Order, OrderItem } from "../types";

export const orderService = {
  getAll: async (): Promise<Order[]> => {
    const { data } = await api.get<Order[]>("/orders");
    return data;
  },
  getById: async (id: string): Promise<Order> => {
    const { data } = await api.get<Order>(`/orders/${id}`);
    return data;
  },
  create: async (items: OrderItem[]): Promise<Order> => {
    const { data } = await api.post<Order>("/orders", { items });
    return data;
  },
};
