import { useState } from 'react';
import { Input } from '../common/Input';
import { Button } from '../common/Button';
import { validateEmail, validatePhone, validateRequired } from '../../utils/validation';
import type { CreateOrderRequest } from '../../types';
import type { CartItem } from '../../types';
import { formatCurrency } from '../../utils/formatCurrency';

interface CheckoutFormProps {
    cartItems: CartItem[];
    total: number;
    onSubmit: (data: CreateOrderRequest) => void;
    loading?: boolean;
}

interface FormData {
    customerName: string;
    phone: string;
    email: string;
    address: string;
    note: string;
}

interface FormErrors {
    customerName?: string;
    phone?: string;
    email?: string;
    address?: string;
}

export const CheckoutForm = ({ cartItems, total, onSubmit, loading }: CheckoutFormProps) => {
    const [form, setForm] = useState<FormData>({ customerName: '', phone: '', email: '', address: '', note: '' });
    const [errors, setErrors] = useState<FormErrors>({});

    const validate = () => {
        const newErrors: FormErrors = {};
        if (!validateRequired(form.customerName)) newErrors.customerName = 'Vui lòng nhập tên';
        else if (form.customerName.length < 2) newErrors.customerName = 'Tên phải có ít nhất 2 ký tự';
        if (!validateRequired(form.phone)) newErrors.phone = 'Vui lòng nhập số điện thoại';
        else if (!validatePhone(form.phone)) newErrors.phone = 'Số điện thoại không hợp lệ (VD: 0901234567)';
        if (!validateRequired(form.email)) newErrors.email = 'Vui lòng nhập email';
        else if (!validateEmail(form.email)) newErrors.email = 'Email không hợp lệ';
        if (!validateRequired(form.address)) newErrors.address = 'Vui lòng nhập địa chỉ';
        else if (form.address.length < 10) newErrors.address = 'Địa chỉ quá ngắn, vui lòng nhập đầy đủ';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = () => {
        if (!validate()) return;
        onSubmit({
            customerName: form.customerName,
            phone: form.phone,
            email: form.email,
            address: form.address,
            note: form.note || undefined,
            items: cartItems.map(i => ({ productId: i.product.id, quantity: i.quantity })),
        });
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2 space-y-6">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100">
                    <h2 className="font-bold text-stone-800 text-lg mb-1">Thông tin giao hàng</h2>
                    <p className="text-xs text-stone-400 mb-6">Shipping Information</p>
                    <div className="space-y-4">
                        <Input label="Họ và tên *" placeholder="Nguyễn Văn A" value={form.customerName}
                            onChange={e => setForm(f => ({ ...f, customerName: e.target.value }))} error={errors.customerName} />
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <Input label="Số điện thoại *" placeholder="0901234567" value={form.phone}
                                onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} error={errors.phone} />
                            <Input label="Email *" type="email" placeholder="email@example.com" value={form.email}
                                onChange={e => setForm(f => ({ ...f, email: e.target.value }))} error={errors.email} />
                        </div>
                        <Input label="Địa chỉ giao hàng *" placeholder="Số nhà, đường, phường/xã, quận/huyện, tỉnh/thành" value={form.address}
                            onChange={e => setForm(f => ({ ...f, address: e.target.value }))} error={errors.address} />
                        <div className="flex flex-col gap-1">
                            <label className="text-sm font-medium text-stone-700">Ghi chú (tùy chọn)</label>
                            <textarea value={form.note} onChange={e => setForm(f => ({ ...f, note: e.target.value }))}
                                placeholder="Ghi chú thêm cho đơn hàng..." rows={3}
                                className="w-full px-4 py-2.5 border border-stone-300 rounded-xl text-sm outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-none" />
                        </div>
                    </div>
                </div>

                {/* Eco note */}
                <div className="bg-green-50 border border-green-200 rounded-2xl p-5 flex gap-3">
                    <span className="text-2xl">🌿</span>
                    <div>
                        <p className="text-sm font-semibold text-green-800">Cam kết xanh của SoiTrend</p>
                        <p className="text-xs text-green-600 mt-1">Mỗi đơn hàng chúng tôi trồng 1 cây tre. Packaging 100% tái chế. We plant 1 bamboo tree per order.</p>
                    </div>
                </div>
            </div>

            {/* Order Summary */}
            <div className="space-y-4">
                <div className="bg-white rounded-2xl p-6 shadow-sm border border-stone-100 sticky top-20">
                    <h2 className="font-bold text-stone-800 mb-4">Đơn hàng của bạn</h2>
                    <div className="space-y-3 max-h-64 overflow-y-auto pr-1 mb-4">
                        {cartItems.map(({ product, quantity }) => (
                            <div key={product.id} className="flex justify-between items-start gap-3 py-2 border-b border-stone-50">
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm text-stone-700 line-clamp-1">{product.productName}</p>
                                    <p className="text-xs text-stone-400">x{quantity}</p>
                                </div>
                                <span className="text-sm font-semibold text-green-700 flex-shrink-0">
                                    {formatCurrency(product.price * quantity)}
                                </span>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between items-center py-3 border-t border-stone-200 mb-4">
                        <span className="font-bold text-stone-800">Tổng cộng</span>
                        <span className="font-bold text-green-700 text-lg">{formatCurrency(total)}</span>
                    </div>
                    <Button onClick={handleSubmit} loading={loading} className="w-full" size="lg">
                        🛍️ Đặt hàng ngay
                    </Button>
                    <p className="text-xs text-stone-400 text-center mt-3">Thanh toán khi nhận hàng (COD)</p>
                </div>
            </div>
        </div>
    );
};