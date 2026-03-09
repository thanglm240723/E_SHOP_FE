import { useAppDispatch, useAppSelector } from '../../store/store';
import { closeCart, removeFromCart, updateQuantity, selectCartItems, selectCartTotal, selectCartIsOpen, clearCart } from '../../store/slices/cartSlice';
import { formatCurrency } from '../../utils/formatCurrency';
import { Button } from '../common/Button';
import { useNavigate } from 'react-router-dom';

export const CartDrawer = () => {
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const items = useAppSelector(selectCartItems);
    const total = useAppSelector(selectCartTotal);
    const isOpen = useAppSelector(selectCartIsOpen);

    const handleCheckout = () => {
        dispatch(closeCart());
        navigate('/checkout');
    };

    return (
        <>
            {/* Overlay */}
            {isOpen && (
                <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50" onClick={() => dispatch(closeCart())} />
            )}

            {/* Drawer */}
            <div className={`fixed right-0 top-0 h-full w-full sm:w-96 bg-white z-50 shadow-2xl flex flex-col transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                {/* Header */}
                <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100">
                    <div>
                        <h2 className="font-bold text-stone-800 text-lg">Giỏ hàng</h2>
                        <p className="text-xs text-stone-400">Shopping Cart</p>
                    </div>
                    <button onClick={() => dispatch(closeCart())} className="p-2 rounded-xl hover:bg-stone-100 transition-colors">
                        <svg className="w-5 h-5 text-stone-500" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>

                {/* Items */}
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                    {items.length === 0 ? (
                        <div className="flex flex-col items-center justify-center h-48 text-stone-400 gap-3">
                            <svg className="w-16 h-16 text-green-100" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                            </svg>
                            <p className="text-sm font-medium">Giỏ hàng trống</p>
                            <p className="text-xs">Your cart is empty</p>
                        </div>
                    ) : (
                        items.map(({ product, quantity }) => (
                            <div key={product.id} className="flex gap-3 p-3 bg-stone-50 rounded-xl">
                                <div className="w-16 h-16 bg-green-50 rounded-lg overflow-hidden flex-shrink-0">
                                    {product.imageUrl
                                        ? <img src={product.imageUrl} alt={product.productName} className="w-full h-full object-cover" />
                                        : <div className="w-full h-full flex items-center justify-center">
                                            <svg viewBox="0 0 24 24" className="w-8 h-8 fill-current text-green-300">
                                                <path d="M12 2C10 5 8 6 8 10c0 2.5 1.5 4.5 4 5.5V22h0V15.5c2.5-1 4-3 4-5.5 0-4-2-5-4-8z" />
                                            </svg>
                                        </div>
                                    }
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-medium text-stone-800 line-clamp-1">{product.productName}</p>
                                    <p className="text-green-700 font-semibold text-sm mt-0.5">{formatCurrency(product.price)}</p>
                                    <div className="flex items-center gap-2 mt-2">
                                        <button onClick={() => dispatch(updateQuantity({ productId: product.id, quantity: quantity - 1 }))}
                                            className="w-6 h-6 rounded-lg bg-white border border-stone-200 text-stone-600 text-xs font-bold hover:border-green-400 hover:text-green-600 transition-colors flex items-center justify-center">−</button>
                                        <span className="text-sm font-semibold w-6 text-center">{quantity}</span>
                                        <button onClick={() => dispatch(updateQuantity({ productId: product.id, quantity: quantity + 1 }))}
                                            disabled={quantity >= product.stock}
                                            className="w-6 h-6 rounded-lg bg-white border border-stone-200 text-stone-600 text-xs font-bold hover:border-green-400 hover:text-green-600 transition-colors flex items-center justify-center disabled:opacity-40">+</button>
                                        <button onClick={() => dispatch(removeFromCart(product.id))}
                                            className="ml-auto text-red-400 hover:text-red-600 transition-colors p-1">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer */}
                {items.length > 0 && (
                    <div className="px-6 py-5 border-t border-stone-100 space-y-3">
                        <div className="flex items-center justify-between">
                            <span className="text-stone-600 font-medium">Tổng cộng</span>
                            <span className="text-green-700 font-bold text-lg">{formatCurrency(total)}</span>
                        </div>
                        <Button onClick={handleCheckout} className="w-full" size="lg">
                            Đặt hàng ngay — Checkout
                        </Button>
                        <button onClick={() => dispatch(clearCart())} className="w-full text-xs text-stone-400 hover:text-red-400 transition-colors py-1">
                            Xóa giỏ hàng
                        </button>
                    </div>
                )}
            </div>
        </>
    );
};