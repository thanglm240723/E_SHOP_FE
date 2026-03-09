import { useDispatch } from 'react-redux';
import type { CartItem as CartItemType } from '../../types';
import { removeFromCart, updateQuantity } from '../../store/slices/cartSlice';
import { formatCurrency } from '../../utils/formatCurrency';

interface CartItemProps {
    item: CartItemType;
}

export const CartItemComponent = ({ item }: CartItemProps) => {
    const dispatch = useDispatch();

    return (
        <div className="flex gap-3 p-3 rounded-xl border border-bamboo-100 bg-bamboo-50/30 hover:bg-bamboo-50 transition-colors">
            {/* Image */}
            <div className="w-16 h-20 rounded-lg overflow-hidden bg-bamboo-100 flex-shrink-0">
                {item.product.imageUrl ? (
                    <img src={item.product.imageUrl} alt={item.product.productName} className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center">
                        <svg className="w-6 h-6 text-bamboo-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14" />
                        </svg>
                    </div>
                )}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-gray-800 line-clamp-2 leading-tight">
                    {item.product.productName}
                </p>
                <p className="text-bamboo-600 font-bold text-sm mt-1">
                    {formatCurrency(item.product.price)}
                </p>

                {/* Quantity controls */}
                <div className="flex items-center gap-2 mt-2">
                    <button
                        onClick={() => dispatch(updateQuantity({ productId: item.product.id, quantity: item.quantity - 1 }))}
                        disabled={item.quantity <= 1}
                        className="w-6 h-6 rounded-full border border-bamboo-300 text-bamboo-700 flex items-center justify-center hover:bg-bamboo-100 disabled:opacity-40 transition-colors"
                    >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 12H4" />
                        </svg>
                    </button>
                    <span className="text-sm font-semibold text-gray-700 w-6 text-center">{item.quantity}</span>
                    <button
                        onClick={() => dispatch(updateQuantity({ productId: item.product.id, quantity: item.quantity + 1 }))}
                        disabled={item.quantity >= item.product.stock}
                        className="w-6 h-6 rounded-full border border-bamboo-300 text-bamboo-700 flex items-center justify-center hover:bg-bamboo-100 disabled:opacity-40 transition-colors"
                    >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                        </svg>
                    </button>

                    <button
                        onClick={() => dispatch(removeFromCart(item.product.id))}
                        className="ml-auto text-red-400 hover:text-red-600 transition-colors p-1 rounded"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    );
};