import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/store';
import { selectCartItems, selectCartTotal, removeFromCart, updateQuantity, clearCart } from '../store/slices/cartSlice';
import { formatCurrency } from '../utils/formatCurrency';
import { Button } from '../components/common/Button';

export const CartPage = () => {
    const dispatch = useAppDispatch();
    const items = useAppSelector(selectCartItems);
    const total = useAppSelector(selectCartTotal);

    if (items.length === 0) return (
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
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold text-stone-800" style={{ fontFamily: 'Georgia, serif' }}>Giỏ hàng</h1>
                    <p className="text-stone-400 text-sm mt-1">Shopping Cart — {items.reduce((s, i) => s + i.quantity, 0)} sản phẩm</p>
                </div>
                <button onClick={() => dispatch(clearCart())} className="text-sm text-red-400 hover:text-red-600 transition-colors">Xóa tất cả</button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-4">
                    {items.map(({ product, quantity }) => (
                        <div key={product.id} className="bg-white rounded-2xl border border-stone-100 shadow-sm p-5 flex gap-4">
                            <Link to={`/products/${product.id}`} className="w-24 h-24 bg-green-50 rounded-xl overflow-hidden flex-shrink-0">
                                {product.imageUrl
                                    ? <img src={product.imageUrl} alt={product.productName} className="w-full h-full object-cover" />
                                    : <div className="w-full h-full flex items-center justify-center">
                                        <svg viewBox="0 0 24 24" className="w-12 h-12 fill-current text-green-300">
                                            <path d="M12 2C10 5 8 6 8 10c0 2.5 1.5 4.5 4 5.5V22h0V15.5c2.5-1 4-3 4-5.5 0-4-2-5-4-8z" />
                                        </svg>
                                    </div>
                                }
                            </Link>
                            <div className="flex-1 min-w-0">
                                <Link to={`/products/${product.id}`} className="font-semibold text-stone-800 hover:text-green-700 line-clamp-1 transition-colors">
                                    {product.productName}
                                </Link>
                                {product.categoryName && <p className="text-xs text-green-600 mt-0.5">{product.categoryName}</p>}
                                <p className="text-green-700 font-bold mt-2">{formatCurrency(product.price)}</p>
                                <div className="flex items-center justify-between mt-3">
                                    <div className="flex items-center gap-2">
                                        <button onClick={() => dispatch(updateQuantity({ productId: product.id, quantity: quantity - 1 }))}
                                            className="w-8 h-8 rounded-lg border border-stone-200 text-stone-600 font-bold hover:border-green-400 hover:text-green-600 transition-colors">−</button>
                                        <span className="w-8 text-center font-semibold">{quantity}</span>
                                        <button onClick={() => dispatch(updateQuantity({ productId: product.id, quantity: quantity + 1 }))}
                                            disabled={quantity >= product.stock}
                                            className="w-8 h-8 rounded-lg border border-stone-200 text-stone-600 font-bold hover:border-green-400 hover:text-green-600 transition-colors disabled:opacity-40">+</button>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="font-bold text-stone-800">{formatCurrency(product.price * quantity)}</span>
                                        <button onClick={() => dispatch(removeFromCart(product.id))} className="text-red-400 hover:text-red-600 transition-colors">
                                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Summary */}
                <div>
                    <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 sticky top-20">
                        <h2 className="font-bold text-stone-800 mb-4">Tóm tắt đơn hàng</h2>
                        <div className="space-y-2.5 mb-4 text-sm">
                            {items.map(({ product, quantity }) => (
                                <div key={product.id} className="flex justify-between text-stone-600">
                                    <span className="line-clamp-1 flex-1 mr-2">{product.productName} x{quantity}</span>
                                    <span className="flex-shrink-0">{formatCurrency(product.price * quantity)}</span>
                                </div>
                            ))}
                        </div>
                        <div className="border-t border-stone-100 pt-4 mb-5 flex justify-between items-center">
                            <span className="font-bold text-stone-800">Tổng cộng</span>
                            <span className="font-bold text-green-700 text-lg">{formatCurrency(total)}</span>
                        </div>
                        <Link to="/checkout">
                            <Button className="w-full" size="lg">Đặt hàng — Checkout</Button>
                        </Link>
                        <Link to="/products" className="block text-center text-sm text-stone-400 hover:text-green-600 mt-3 transition-colors">
                            ← Tiếp tục mua sắm
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};