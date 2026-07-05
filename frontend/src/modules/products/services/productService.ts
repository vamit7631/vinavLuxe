import api from "../../../shared/lib/axios";
import type { Product } from "../types";

// dummyjson.com wraps results in { products, total, skip, limit }
// and uses "title"/"thumbnail" instead of "name"/"imageUrl" — map them here
// so the rest of the app can use a consistent Product shape.
interface DummyProduct {
  id: number;
  title: string;
  description: string;
  price: number;
  thumbnail: string;
  stock: number;
  category: string;
}

interface DummyProductsResponse {
  products: DummyProduct[];
  total: number;
  skip: number;
  limit: number;
}

const mapProduct = (p: DummyProduct): Product => ({
  id: String(p.id),
  name: p.title,
  description: p.description,
  price: p.price,
  imageUrl: p.thumbnail,
  stock: p.stock,
  category: p.category,
});

export const productService = {
  getAll: async (): Promise<Product[]> => {
    const { data } = await api.get<DummyProductsResponse>("/products");
    return data.products.map(mapProduct);
  },
  getById: async (id: string): Promise<Product> => {
    const { data } = await api.get<DummyProduct>(`/products/${id}`);
    return mapProduct(data);
  },
  getByCategory: async (category: string): Promise<Product[]> => {
    const { data } = await api.get<DummyProductsResponse>(
      `/products/category/${category}`
    );
    return data.products.map(mapProduct);
  },
};
