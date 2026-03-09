import axiosInstance from './axiosConfig';
import type { ApiResponse, CreateOrderRequest, Order, PaginatedResponse } from '../../types';

export const orderService = {
    createOrder: async (request: CreateOrderRequest) => {
        const response = await axiosInstance.post<ApiResponse<Order>>('/orders', request);
        return response.data;
    },

    trackOrder: async (orderCode: string) => {
        const response = await axiosInstance.get<ApiResponse<Order>>(`/orders/track/${orderCode}`);
        return response.data;
    },

    getOrderById: async (id: number) => {
        const response = await axiosInstance.get<ApiResponse<Order>>(`/orders/${id}`);
        return response.data;
    },

    getOrders: async (pageNumber = 1, pageSize = 10, status?: number) => {
        const response = await axiosInstance.get<ApiResponse<PaginatedResponse<Order>>>('/orders', {
            params: { pageNumber, pageSize, status },
        });
        return response.data;
    },
};