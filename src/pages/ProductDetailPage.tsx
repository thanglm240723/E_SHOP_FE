import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/store';
import { fetchProductById, clearCurrentProduct } from '../store/slices/productsSlice';
import { addToCart, openCart } from '../store/slices/cartSlice';
import { PageLoading } from '../components/common/Loading';
import { Button } from '../components/common/Button';
import { formatCurrency } from '../utils/formatCurrency';

export const ProductDetailPage = () => {
    const { id } = useParams<{ id: string }>();
    const dispatch = useAppDispatch();
    const navigate = useNavigate();
    const { currentProduct: product, loading, error } = useAppSelector(s => s.products);
    const [qty, setQty] = useState(1);
    const [added, setAdded] = useState(false);
    const [imgError, setImgError] = useState(false);

    useEffect(() => {
        if (id) dispatch(fetchProductById(Number(id)));
        return () => { dispatch(clearCurrentProduct()); };
    }, [id, dispatch]);

    const handleAddToCart = () => {
        if (!product) return;
        dispatch(addToCart({ product, quantity: qty }));
        dispatch(openCart());
        setAdded(true);
        setTimeout(() => setAdded(false), 2000);
    };

    if (loading) return <PageLoading />;
    if (error || !product) return (
        <div className="max-w-7xl mx-auto px-4 py-20 text-center">
            <p className="text-stone-500 mb-4">Không tìm thấy sản phẩm</p>
            <Link to="/products" className="text-green-600 hover:underline text-sm">← Quay lại danh sách</Link>
        </div>
    );

    const isOutOfStock = product.stock === 0;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-stone-400 mb-8">
                <Link to="/" className="hover:text-green-600">Trang chủ</Link>
                <span>/</span>
                <Link to="/products" className="hover:text-green-600">Sản phẩm</Link>
                <span>/</span>
                <span className="text-stone-700 line-clamp-1">{product.productName}</span>
            </nav>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16">
                {/* Image */}
                <div className="aspect-square bg-gradient-to-br from-green-50 to-stone-100 rounded-3xl overflow-hidden">
                    {!imgError && product.imageUrl ? (
                        <img src={product.imageUrl} alt={product.productName} onError={() => setImgError(true)}
                            className="w-full h-full object-cover" />
                    ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center text-green-300">
                            <svg viewBox="0 0 24 24" className="w-32 h-32 fill-current">
                                <path d="M12 2C10 5 8 6 8 10c0 2.5 1.5 4.5 4 5.5V22h0V15.5c2.5-1 4-3 4-5.5 0-4-2-5-4-8z" />
                            </svg>
                            <span className="text-green-200 text-sm mt-2">SoiTrend</span>
                        </div>
                    )}
                </div>

                {/* Info */}
                <div>
                    {product.categoryName && (
                        <span className="text-green-600 text-sm font-semibold">{product.categoryName}</span>
                    )}
                    <h1 className="text-3xl font-bold text-stone-800 mt-2 mb-3 leading-tight" style={{ fontFamily: 'Georgia, serif' }}>
                        {product.productName}
                    </h1>
                    <p className="text-4xl font-bold text-green-700 mb-6">{formatCurrency(product.price)}</p>

                    {product.description && (
                        <div className="mb-6">
                            <p className="text-stone-600 leading-relaxed">{product.description}</p>
                        </div>
                    )}

                    {/* Stock */}
                    <div className="mb-6">
                        {isOutOfStock ? (
                            <span className="inline-flex items-center gap-1.5 bg-stone-100 text-stone-500 text-sm font-medium px-3 py-1.5 rounded-full">
                                <span className="w-2 h-2 bg-stone-400 rounded-full"></span> Hết hàng
                            </span>
                        ) : (
                            <span className="inline-flex items-center gap-1.5 bg-green-50 text-green-700 text-sm font-medium px-3 py-1.5 rounded-full">
                                <span className="w-2 h-2 bg-green-500 rounded-full"></span> Còn {product.stock} sản phẩm
                            </span>
                        )}
                    </div>

                    {/* Quantity */}
                    {!isOutOfStock && (
                        <div className="mb-6">
                            <label className="text-sm font-medium text-stone-700 block mb-2">Số lượng</label>
                            <div className="flex items-center gap-3">
                                <button onClick={() => setQty(q => Math.max(1, q - 1))}
                                    className="w-10 h-10 rounded-xl border border-stone-200 text-stone-600 font-bold hover:border-green-500 hover:text-green-600 transition-colors">−</button>
                                <span className="w-12 text-center font-bold text-stone-800 text-lg">{qty}</span>
                                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))}
                                    disabled={qty >= product.stock}
                                    className="w-10 h-10 rounded-xl border border-stone-200 text-stone-600 font-bold hover:border-green-500 hover:text-green-600 transition-colors disabled:opacity-40">+</button>
                            </div>
                        </div>
                    )}

                    {/* Actions */}
                    <div className="flex flex-col sm:flex-row gap-3 mb-8">
                        {isOutOfStock ? (
                            <Button variant="secondary" disabled className="flex-1" size="lg">Hết hàng</Button>
                        ) : (
                            <>
                                <Button onClick={handleAddToCart} variant={added ? 'secondary' : 'outline'} className="flex-1" size="lg">
                                    {added ? '✓ Đã thêm vào giỏ!' : '🛒 Thêm vào giỏ hàng'}
                                </Button>
                                <Button onClick={() => { handleAddToCart(); navigate('/checkout'); }} className="flex-1" size="lg">
                                    Mua ngay — Buy Now
                                </Button>
                            </>
                        )}
                    </div>

                    {/* Eco features */}
                    <div className="border-t border-stone-100 pt-6 space-y-2.5">
                        {[
                            { icon: '🌿', text: '100% sợi tre tự nhiên — Natural bamboo fiber' },
                            { icon: '🦠', text: 'Kháng khuẩn, khử mùi — Antibacterial & odor-resistant' },
                            { icon: '💧', text: 'Thấm hút mồ hôi — Moisture-wicking' },
                            { icon: '📦', text: 'Đóng gói tái chế — Eco packaging' },
                        ].map(({ icon, text }) => (
                            <div key={text} className="flex items-center gap-2.5 text-sm text-stone-600">
                                <span>{icon}</span><span>{text}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};