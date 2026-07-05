import { useQuery } from "@tanstack/react-query";
import { productService } from "./productService";

export const useProducts = () =>
  useQuery({
    queryKey: ["products"],
    queryFn: productService.getAll,
  });

export const useProductsByCategory = (category: string) =>
  useQuery({
    queryKey: ["products", "category", category],
    queryFn: () => productService.getByCategory(category),
    enabled: !!category,
  });

export const useProduct = (id: string) =>
  useQuery({
    queryKey: ["products", id],
    queryFn: () => productService.getById(id),
    enabled: !!id,
  });
