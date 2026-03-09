export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const ORDER_STATUS = {
    0: { label: 'Chờ xác nhận', labelEn: 'Pending', color: 'warning' },
    1: { label: 'Đã xác nhận', labelEn: 'Confirmed', color: 'primary' },
    2: { label: 'Đang giao hàng', labelEn: 'Shipping', color: 'info' },
    3: { label: 'Hoàn thành', labelEn: 'Completed', color: 'success' },
    4: { label: 'Đã hủy', labelEn: 'Cancelled', color: 'danger' },
} as const;

export const PAGINATION = {
    DEFAULT_PAGE_SIZE: 12,
    MAX_PAGE_SIZE: 50,
};