import { forwardRef } from 'react';
import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helpText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({ label, error, helpText, className = '', ...props }, ref) => (
    <div className="flex flex-col gap-1">
        {label && <label className="text-sm font-medium text-stone-700">{label}</label>}
        <input
            ref={ref}
            className={`w-full px-4 py-2.5 border rounded-xl text-sm transition-all duration-200 outline-none
        focus:ring-2 focus:ring-green-500 focus:border-transparent
        ${error ? 'border-red-400 bg-red-50' : 'border-stone-300 bg-white hover:border-stone-400'}
        ${className}`}
            {...props}
        />
        {error && <p className="text-xs text-red-500">{error}</p>}
        {helpText && !error && <p className="text-xs text-stone-400">{helpText}</p>}
    </div>
));
Input.displayName = 'Input';