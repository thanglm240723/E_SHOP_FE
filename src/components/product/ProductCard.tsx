import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { Product } from '../../types';
import { useAppDispatch } from '../../store/store';
import { addToCart, openCart } from '../../store/slices/cartSlice';
import { formatCurrency } from '../../utils/formatCurrency';


interface ProductCardProps { product: Product; }

export const ProductCard = ({ product }: ProductCardProps) => {
    const dispatch = useAppDispatch();
    const [added, setAdded] = useState(false);
    const [imgError, setImgError] = useState(false);

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        dispatch(addToCart({ product, quantity: 1 }));
        dispatch(openCart());
        setAdded(true);
        setTimeout(() => setAdded(false), 1500);
    };

    const isOutOfStock = product.stock === 0;

    return (
        <Link to={`/products/${product.id}`} className="group block">
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 border border-stone-100 hover:border-green-200 hover:-translate-y-1">
                {/* Image */}
                <div className="relative aspect-[4/5] bg-gradient-to-br from-green-50 to-stone-100 overflow-hidden">
                    {!imgError && product.imageUrl ? (
                        <img src={product.imageUrl} alt={product.productName} onError={() => setImgError(true)}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-green-300">
                            <svg viewBox="0 0 24 24" className="w-16 h-16 fill-current mb-2">
                                <path d="M12 2C10 5 8 6 8 10c0 2.5 1.5 4.5 4 5.5V22h0V15.5c2.5-1 4-3 4-5.5 0-4-2-5-4-8z" />
                            </svg>
                            <span className="text-xs text-green-200">SoiTrend</span>
                        </div>
                    )}

                    {/* Badges */}
                    <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                        {isOutOfStock && (
                            <span className="bg-stone-800/80 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full backdrop-blur-sm">
                                Hết hàng
                            </span>
                        )}
                        {product.stock > 0 && product.stock <= 5 && (
                            <span className="bg-amber-500/90 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
                                Còn {product.stock}
                            </span>
                        )}
                        {product.categoryName && (
                            <span className="bg-green-600/90 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full backdrop-blur-sm">
                                {product.categoryName}
                            </span>
                        )}
                    </div>

                    {/* Add to cart overlay */}
                    {!isOutOfStock && (
                        <div className="absolute inset-x-0 bottom-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                            <button onClick={handleAddToCart}
                                className={`w-full py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${added ? 'bg-green-500 text-white' : 'bg-white/95 backdrop-blur-sm text-green-700 hover:bg-green-600 hover:text-white'
                                    }`}>
                                {added ? '✓ Đã thêm!' : '🛒 Thêm vào giỏ'}
                            </button>
                        </div>
                    )}
                </div>

                {/* Info */}
                <div className="p-4">
                    <p className="text-xs text-green-600 font-medium mb-1">{product.categoryName || 'SoiTrend'}</p>
                    <h3 className="font-semibold text-stone-800 text-sm leading-snug line-clamp-2 mb-2 group-hover:text-green-700 transition-colors">
                        {product.productName}
                    </h3>
                    <div className="flex items-center justify-between">
                        <span className="text-green-700 font-bold text-base">{formatCurrency(product.price)}</span>
                        {isOutOfStock
                            ? <span className="text-xs text-stone-400">Hết hàng</span>
                            : <span className="text-xs text-stone-400">Còn {product.stock}</span>
                        }
                    </div>
                </div>
            </div>
        </Link>
    );
};