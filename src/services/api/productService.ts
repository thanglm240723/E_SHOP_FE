import axiosInstance from './axiosConfig';
import type { ApiResponse, Category, PaginatedResponse, Product, ProductFilterParams } from '../../types';

export const productService = {
  getProducts: async (params: ProductFilterParams) => {
    const response = await axiosInstance.get<ApiResponse<PaginatedResponse<Product>>>('/products', { params });
    return response.data;
  },

  getProductById: async (id: number) => {
    const response = await axiosInstance.get<ApiResponse<Product>>(`/products/${id}`);
    return response.data;
  },

  getProductsByCategory: async (categoryId: number) => {
    const response = await axiosInstance.get<ApiResponse<Product[]>>(`/products/by-category/${categoryId}`);
    return response.data;
  },

  getCategories: async () => {
    const response = await axiosInstance.get<ApiResponse<Category[]>>('/categories');
    return response.data;
  },
};