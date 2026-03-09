import type { ButtonHTMLAttributes, ReactNode } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'danger' | 'ghost';
    size?: 'sm' | 'md' | 'lg';
    loading?: boolean;
    children: ReactNode;
}

export const Button = ({ variant = 'primary', size = 'md', loading, children, className = '', disabled, ...props }: ButtonProps) => {
    const base = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed';
    const variants = {
        primary: 'bg-green-600 hover:bg-green-700 text-white shadow-sm hover:shadow-md active:scale-95',
        secondary: 'bg-stone-100 hover:bg-stone-200 text-stone-800',
        outline: 'border-2 border-green-600 text-green-600 hover:bg-green-50 active:scale-95',
        danger: 'bg-red-500 hover:bg-red-600 text-white',
        ghost: 'text-green-700 hover:bg-green-50',
    };
    const sizes = { sm: 'text-sm py-1.5 px-4', md: 'text-sm py-2.5 px-6', lg: 'text-base py-3 px-8' };

    return (
        <button {...props} disabled={disabled || loading} className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}>
            {loading && <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />}
            {children}
        </button>
    );
};