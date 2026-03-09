export interface Product {
    id: number;
    productName: string;
    description?: string;
    price: number;
    imageUrl?: string;
    stock: number;
    isActive: boolean;
    categoryId?: number;
    categoryName?: string;
    createdAt: string;
}

export interface Category {
    id: number;
    categoryName: string;
    description?: string;
    isActive: boolean;
    productCount: number;
}

export interface OrderItem {
    productId: number;
    productName: string;
    price: number;
    quantity: number;
    subTotal: number;
}

export interface Order {
    id: number;
    orderCode: string;
    customerName: string;
    phone: string;
    email: string;
    address: string;
    note?: string;
    totalAmount: number;
    status: number;
    statusText: string;
    createdAt: string;
    items: OrderItem[];
}

export interface CartItem {
    product: Product;
    quantity: number;
}

export interface PaginatedResponse<T> {
    items: T[];
    pageNumber: number;
    pageSize: number;
    totalPages: number;
    totalCount: number;
    hasPrevious: boolean;
    hasNext: boolean;
}

export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data?: T;
    errors?: string[];
}

export interface CreateOrderRequest {
    customerName: string;
    phone: string;
    email: string;
    address: string;
    note?: string;
    items: { productId: number; quantity: number }[];
}

export interface ProductFilterParams {
    pageNumber?: number;
    pageSize?: number;
    categoryId?: number;
    searchTerm?: string;
}