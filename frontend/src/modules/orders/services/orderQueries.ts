import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { orderService } from "./orderService";
import type { OrderItem } from "../types";

export const useOrders = () =>
  useQuery({ queryKey: ["orders"], queryFn: orderService.getAll });

export const useOrder = (id: string) =>
  useQuery({
    queryKey: ["orders", id],
    queryFn: () => orderService.getById(id),
    enabled: !!id,
  });

export const useCreateOrder = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (items: OrderItem[]) => orderService.create(items),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });
};
