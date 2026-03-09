export const validatePhone = (phone: string): boolean => {
    return /^(0|\+84)[0-9]{9}$/.test(phone);
};

export const validateEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const validateRequired = (value: string): boolean => {
    return value.trim().length > 0;
};