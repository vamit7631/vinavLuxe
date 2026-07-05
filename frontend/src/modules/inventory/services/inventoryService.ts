import api from "../../../shared/lib/axios";
import type { InventoryItem } from "../types";

export const inventoryService = {
  getAll: async (): Promise<InventoryItem[]> => {
    const { data } = await api.get<InventoryItem[]>("/inventory");
    return data;
  },
  adjustStock: async (
    productId: string,
    quantity: number
  ): Promise<InventoryItem> => {
    const { data } = await api.patch<InventoryItem>(`/inventory/${productId}`, {
      quantity,
    });
    return data;
  },
};
