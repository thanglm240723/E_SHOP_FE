import axios from 'axios';
import { API_BASE_URL } from '../../utils/constants';

const axiosInstance = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: { 'Content-Type': 'application/json' },
});

axiosInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        const message = error.response?.data?.message || 'Đã xảy ra lỗi. Vui lòng thử lại.';
        return Promise.reject(new Error(message));
    }
);

export default axiosInstance;