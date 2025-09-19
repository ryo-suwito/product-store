import { Product, ProductsResponse, Category } from '../types/products';

const BASE_URL = 'https://dummyjson.com';

export async function getAllProducts(): Promise<ProductsResponse> {
  const response = await fetch(`${BASE_URL}/products?limit=100`, {
    next: { revalidate: 3600 },
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch products');
  }
  
  return response.json();
}

export async function getProductById(id: string): Promise<Product> {
  const response = await fetch(`${BASE_URL}/products/${id}`, {
    next: { revalidate: 3600 },
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch product');
  }
  
  return response.json();
}

export async function getProductCategories(): Promise<Category[]> {
  const response = await fetch(`${BASE_URL}/products/categories`, {
    next: { revalidate: 86400 },
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch categories');
  }
  
  return response.json();
}

export async function getProductsByCategory(category: string): Promise<ProductsResponse> {
  const response = await fetch(`${BASE_URL}/products/category/${category}?limit=10`, {
    next: { revalidate: 3600 },
  });
  
  if (!response.ok) {
    throw new Error('Failed to fetch products by category');
  }
  
  return response.json();
}