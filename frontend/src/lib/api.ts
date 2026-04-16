import { Product } from "./types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";

export const getProducts = async (): Promise<Product[]> => {
  const response = await fetch(`${API_URL}/api/products`, {
    cache: "no-store"
  });

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  return response.json();
};

export const getProductById = async (id: string): Promise<Product | null> => {
  const response = await fetch(`${API_URL}/api/products/${id}`, {
    cache: "no-store"
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Failed to fetch product detail");
  }

  return response.json();
};

export const getApiBaseUrl = (): string => API_URL;
