import { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/store';
import { selectCartItems, selectCartTotal, clearCart } from '../store/slices/cartSlice';
import { createOrder, resetOrder } from '../store/slices/ordersSlice';
import { CheckoutForm } from '../components/checkout/CheckoutForm';
import type { CreateOrderRequest } from '../types';

export const CheckoutPage = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const cartItems = useAppSelector(selectCartItems);
    const total = useAppSelector(selectCartTotal);
    const { loading, success, error } = useAppSelector(s => s.orders);

    useEffect(() => {
        if (success) {
            dispatch(clearCart());
            navigate('/order-success');
        }
    }, [success]);

    useEffect(() => {
        return () => { dispatch(resetOrder()); };
    }, []);

    const handleSubmit = (data: CreateOrderRequest) => {
        dispatch(createOrder(data));
    };

    if (cartItems.length === 0) return (
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
            <div className="text-6xl mb-4">🛒</div>
            <h2 className="text-xl font-bold text-stone-700 mb-2">Giỏ hàng trống</h2>
            <p className="text-stone-400 text-sm mb-6">Your cart is empty</p>
            <Link to="/products" className="inline-flex items-center gap-2 bg-green-600 text-white font-semibold py-3 px-6 rounded-xl hover:bg-green-700 transition-colors">
                Tiếp tục mua sắm
            </Link>
        </div>
    );

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-stone-800" style={{ fontFamily: 'Georgia, serif' }}>Đặt hàng</h1>
                <p className="text-stone-400 text-sm mt-1">Checkout</p>
            </div>

            {error && (
                <div className="mb-6 bg-red-50 border border-red-200 text-red-700 rounded-2xl px-5 py-4 text-sm">
                    ⚠️ {error}
                </div>
            )}

            <CheckoutForm cartItems={cartItems} total={total} onSubmit={handleSubmit} loading={loading} />
        </div>
    );
};