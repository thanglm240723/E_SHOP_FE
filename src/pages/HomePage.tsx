import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/store';
import { fetchFeaturedProducts, fetchCategories } from '../store/slices/productsSlice';
import { ProductCard } from '../components/product/ProductCard';
import { Loading } from '../components/common/Loading';

export const HomePage = () => {
    const dispatch = useAppDispatch();
    const { featuredProducts, categories, loading } = useAppSelector(s => s.products);

    useEffect(() => {
        dispatch(fetchFeaturedProducts());
        dispatch(fetchCategories());
    }, [dispatch]);

    return (
        <div style={{ fontFamily: "'Be Vietnam Pro', sans-serif" }}>

            {/* ── HERO ── */}
            <section style={{
                background: 'linear-gradient(135deg, #f8fdf8 0%, #eef7ee 40%, #e0f0e0 100%)',
                minHeight: '92vh',
                display: 'flex',
                alignItems: 'center',
                position: 'relative',
                overflow: 'hidden',
            }}>
                {/* decorative circles */}
                <div style={{ position: 'absolute', top: '-80px', right: '-80px', width: '400px', height: '400px', borderRadius: '50%', background: 'rgba(45,110,68,0.07)', pointerEvents: 'none' }} />
                <div style={{ position: 'absolute', bottom: '-60px', left: '-60px', width: '300px', height: '300px', borderRadius: '50%', background: 'rgba(45,110,68,0.05)', pointerEvents: 'none' }} />
                {/* bamboo lines */}
                <div style={{ position: 'absolute', right: '12%', top: 0, bottom: 0, display: 'flex', gap: '18px', pointerEvents: 'none', opacity: 0.12 }}>
                    {[80, 120, 60, 100].map((h, i) => (
                        <div key={i} style={{ width: '14px', height: `${h}%`, background: '#2d6e44', borderRadius: '99px', marginTop: i % 2 === 0 ? 0 : '5%' }} />
                    ))}
                </div>

                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 32px', width: '100%' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', alignItems: 'center' }}>
                        {/* LEFT */}
                        <div>
                            <div style={{
                                display: 'inline-flex', alignItems: 'center', gap: '8px',
                                background: '#2d6e44', color: 'white',
                                padding: '6px 16px', borderRadius: '99px',
                                fontSize: '12px', fontWeight: 600, letterSpacing: '0.05em',
                                marginBottom: '28px',
                            }}>
                                🌿 100% Sợi Tre Tự Nhiên
                            </div>

                            <h1 style={{
                                fontSize: 'clamp(42px, 5vw, 72px)',
                                fontWeight: 800,
                                lineHeight: 1.15,
                                color: '#0d2818',
                                marginBottom: '8px',
                                fontFamily: "'Be Vietnam Pro', sans-serif",
                            }}>
                                Mặc đẹp,
                            </h1>
                            <h1 style={{
                                fontSize: 'clamp(42px, 5vw, 72px)',
                                fontWeight: 800,
                                lineHeight: 1.15,
                                color: '#2d6e44',
                                marginBottom: '24px',
                                fontFamily: "'Be Vietnam Pro', sans-serif",
                            }}>
                                Sống xanh.
                            </h1>

                            <p style={{ fontSize: '16px', color: '#4b6e55', lineHeight: 1.7, marginBottom: '8px', maxWidth: '440px' }}>
                                Thời trang từ sợi tre tự nhiên — mềm mại, kháng khuẩn, thân thiện với môi trường.
                            </p>
                            <p style={{ fontSize: '14px', color: '#8aab95', lineHeight: 1.6, marginBottom: '36px', maxWidth: '440px', fontStyle: 'italic' }}>
                                Bamboo fiber fashion — soft, antibacterial &amp; eco-friendly.
                            </p>

                            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap', marginBottom: '48px' }}>
                                <Link to="/products" style={{
                                    background: '#2d6e44', color: 'white',
                                    padding: '14px 32px', borderRadius: '14px',
                                    fontWeight: 700, fontSize: '15px', textDecoration: 'none',
                                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                                    boxShadow: '0 4px 20px rgba(45,110,68,0.35)',
                                    transition: 'all 0.2s',
                                }}>
                                    Khám phá ngay →
                                </Link>
                                <Link to="/order-tracking" style={{
                                    background: 'white', color: '#2d6e44',
                                    padding: '14px 28px', borderRadius: '14px',
                                    fontWeight: 600, fontSize: '15px', textDecoration: 'none',
                                    border: '2px solid #c8e6c9',
                                    display: 'inline-flex', alignItems: 'center', gap: '8px',
                                }}>
                                    📦 Tra cứu đơn hàng
                                </Link>
                            </div>

                            <div style={{ display: 'flex', gap: '40px' }}>
                                {[['5,000+', 'Khách hàng'], ['100+', 'Sản phẩm'], ['100%', 'Sợi tre']].map(([val, label]) => (
                                    <div key={label}>
                                        <div style={{ fontSize: '26px', fontWeight: 800, color: '#0d2818' }}>{val}</div>
                                        <div style={{ fontSize: '13px', color: '#8aab95', marginTop: '2px' }}>{label}</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* RIGHT — visual card */}
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <div style={{
                                background: 'white',
                                borderRadius: '32px',
                                padding: '40px',
                                boxShadow: '0 20px 60px rgba(45,110,68,0.15)',
                                maxWidth: '380px',
                                width: '100%',
                                border: '1px solid #e8f5e9',
                            }}>
                                <div style={{ fontSize: '72px', textAlign: 'center', marginBottom: '20px' }}>🎋</div>
                                <h3 style={{ textAlign: 'center', fontSize: '22px', fontWeight: 800, color: '#0d2818', marginBottom: '6px', fontFamily: "'Be Vietnam Pro', sans-serif" }}>SoiTrend</h3>
                                <p style={{ textAlign: 'center', fontSize: '13px', color: '#8aab95', marginBottom: '24px' }}>Bamboo Fiber Collection 2024</p>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                    {[
                                        ['🦠', 'Kháng khuẩn', 'Antibacterial'],
                                        ['💧', 'Thấm hút tốt', 'Moisture-wicking'],
                                        ['🌿', 'Tự nhiên 100%', 'All Natural'],
                                        ['♻️', 'Tái chế được', 'Biodegradable'],
                                    ].map(([icon, vi, en]) => (
                                        <div key={vi} style={{
                                            background: '#f0f7f0', borderRadius: '12px', padding: '12px',
                                            textAlign: 'center', border: '1px solid #d8edd9',
                                        }}>
                                            <div style={{ fontSize: '20px', marginBottom: '4px' }}>{icon}</div>
                                            <div style={{ fontSize: '12px', fontWeight: 700, color: '#235535' }}>{vi}</div>
                                            <div style={{ fontSize: '10px', color: '#8aab95' }}>{en}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── PROMO STRIP ── */}
            <section style={{ background: '#2d6e44', padding: '20px 32px' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'center', gap: '60px', flexWrap: 'wrap' }}>
                    {[
                        ['🚚', 'Miễn phí giao hàng', 'Free Shipping toàn quốc'],
                        ['🌱', 'Trồng 1 cây mỗi đơn', 'Plant a tree per order'],
                        ['♻️', 'Đóng gói tái chế', 'Eco packaging 100%'],
                    ].map(([icon, vi, en]) => (
                        <div key={vi} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                            <span style={{ fontSize: '24px' }}>{icon}</span>
                            <div>
                                <div style={{ color: 'white', fontWeight: 700, fontSize: '14px' }}>{vi}</div>
                                <div style={{ color: '#86c098', fontSize: '12px' }}>{en}</div>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* ── CATEGORIES ── */}
            {categories.length > 0 && (
                <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '64px 32px 0' }}>
                    <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                        <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.15em', color: '#2d6e44', textTransform: 'uppercase', marginBottom: '8px' }}>Danh mục</p>
                        <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#0d2818', fontFamily: "'Be Vietnam Pro', sans-serif" }}>Bộ sưu tập</h2>
                    </div>
                    <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
                        {categories.map(cat => (
                            <Link key={cat.id} to={`/products?categoryId=${cat.id}`} style={{
                                padding: '10px 22px',
                                background: 'white',
                                border: '2px solid #e8f5e9',
                                borderRadius: '99px',
                                color: '#235535',
                                fontWeight: 600,
                                fontSize: '14px',
                                textDecoration: 'none',
                                display: 'flex', alignItems: 'center', gap: '6px',
                                transition: 'all 0.2s',
                                boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                            }}>
                                🎋 {cat.categoryName}
                                <span style={{ background: '#e8f5e9', color: '#2d6e44', borderRadius: '99px', padding: '1px 8px', fontSize: '11px', fontWeight: 700 }}>
                                    {cat.productCount}
                                </span>
                            </Link>
                        ))}
                    </div>
                </section>
            )}

            {/* ── FEATURED PRODUCTS ── */}
            <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '64px 32px' }}>
                <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: '32px' }}>
                    <div>
                        <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.15em', color: '#2d6e44', textTransform: 'uppercase', marginBottom: '6px' }}>Nổi bật / Featured</p>
                        <h2 style={{ fontSize: '32px', fontWeight: 800, color: '#0d2818', fontFamily: "'Be Vietnam Pro', sans-serif" }}>Sản phẩm nổi bật</h2>
                    </div>
                    <Link to="/products" style={{
                        color: '#2d6e44', fontWeight: 700, fontSize: '14px', textDecoration: 'none',
                        display: 'flex', alignItems: 'center', gap: '4px',
                        padding: '10px 20px', border: '2px solid #c8e6c9', borderRadius: '10px',
                    }}>
                        Xem tất cả →
                    </Link>
                </div>

                {loading ? (
                    <div style={{ minHeight: '300px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Loading size="lg" text="Đang tải sản phẩm..." />
                    </div>
                ) : featuredProducts.length === 0 ? (
                    <div style={{ textAlign: 'center', padding: '80px 0', color: '#8aab95' }}>
                        <div style={{ fontSize: '48px', marginBottom: '12px' }}>🎋</div>
                        <p style={{ fontWeight: 600 }}>Chưa có sản phẩm nào</p>
                        <p style={{ fontSize: '13px' }}>Backend chưa kết nối hoặc chưa có dữ liệu</p>
                    </div>
                ) : (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '24px' }}>
                        {featuredProducts.map(p => <ProductCard key={p.id} product={p} />)}
                    </div>
                )}
            </section>

            {/* ── ABOUT / BRAND STORY ── */}
            <section style={{ background: '#f8fdf8', borderTop: '1px solid #e8f5e9', borderBottom: '1px solid #e8f5e9' }}>
                <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '80px 32px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '80px', alignItems: 'center' }}>
                        <div>
                            <p style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.15em', color: '#2d6e44', textTransform: 'uppercase', marginBottom: '16px' }}>
                                Câu chuyện — Our Story
                            </p>
                            <h2 style={{ fontSize: '36px', fontWeight: 800, color: '#0d2818', lineHeight: 1.3, marginBottom: '20px', fontFamily: "'Be Vietnam Pro', sans-serif" }}>
                                Từ rừng tre Việt Nam<br />
                                <span style={{ color: '#2d6e44' }}>đến tủ đồ của bạn</span>
                            </h2>
                            <p style={{ color: '#4b6e55', lineHeight: 1.8, marginBottom: '12px', fontSize: '15px' }}>
                                SoiTrend ra đời từ niềm tin rằng thời trang không nhất thiết phải đánh đổi với môi trường.
                                Chúng tôi sử dụng 100% sợi tre tự nhiên từ vùng núi phía Bắc Việt Nam.
                            </p>
                            <p style={{ color: '#8aab95', lineHeight: 1.8, fontSize: '13px', fontStyle: 'italic', marginBottom: '36px' }}>
                                Born from the belief that fashion doesn't have to cost the Earth.
                                We use 100% natural bamboo fiber from Northern Vietnam's highlands.
                            </p>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                {[
                                    ['🌱', 'Tự nhiên 100%', 'Natural & Organic'],
                                    ['🦠', 'Kháng khuẩn', 'Antibacterial'],
                                    ['💧', 'Thấm hút tốt', 'Moisture-wicking'],
                                    ['♻️', 'Tái chế được', 'Fully Recyclable'],
                                ].map(([icon, vi, en]) => (
                                    <div key={vi} style={{
                                        display: 'flex', alignItems: 'flex-start', gap: '12px',
                                        background: 'white', borderRadius: '14px', padding: '14px 16px',
                                        border: '1px solid #e8f5e9', boxShadow: '0 2px 8px rgba(0,0,0,0.04)',
                                    }}>
                                        <span style={{ fontSize: '22px', flexShrink: 0 }}>{icon}</span>
                                        <div>
                                            <p style={{ fontWeight: 700, color: '#0d2818', fontSize: '14px', marginBottom: '2px' }}>{vi}</p>
                                            <p style={{ color: '#8aab95', fontSize: '12px' }}>{en}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* visual */}
                        <div style={{ display: 'flex', justifyContent: 'center' }}>
                            <div style={{
                                background: 'white', borderRadius: '32px', padding: '48px 40px',
                                boxShadow: '0 20px 60px rgba(45,110,68,0.12)',
                                border: '1px solid #e8f5e9', textAlign: 'center', maxWidth: '360px', width: '100%',
                            }}>
                                <div style={{ fontSize: '64px', marginBottom: '16px' }}>🎋</div>
                                <blockquote style={{ fontSize: '16px', color: '#235535', lineHeight: 1.7, fontStyle: 'italic', marginBottom: '16px', fontWeight: 500 }}>
                                    "Mỗi chiếc áo chúng tôi làm ra, một cây tre được giữ lại cho tương lai."
                                </blockquote>
                                <p style={{ fontSize: '12px', color: '#8aab95', fontStyle: 'italic', marginBottom: '20px' }}>
                                    "Every garment we make, a bamboo is preserved for the future."
                                </p>
                                <div style={{
                                    background: '#2d6e44', color: 'white', borderRadius: '12px',
                                    padding: '10px 20px', display: 'inline-block', fontSize: '13px', fontWeight: 700,
                                }}>
                                    🌿 Eco-First Since 2024
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── PROMO BANNER ── */}
            <section style={{ maxWidth: '1200px', margin: '0 auto', padding: '64px 32px' }}>
                <div style={{
                    background: 'linear-gradient(135deg, #1a3f28 0%, #2d6e44 50%, #3d8a58 100%)',
                    borderRadius: '28px', padding: '60px 48px', textAlign: 'center',
                    position: 'relative', overflow: 'hidden',
                }}>
                    {/* bamboo deco */}
                    <div style={{ position: 'absolute', left: '32px', top: 0, bottom: 0, display: 'flex', gap: '12px', opacity: 0.15, pointerEvents: 'none' }}>
                        {[70, 100, 80].map((h, i) => <div key={i} style={{ width: '10px', height: `${h}%`, background: 'white', borderRadius: '99px' }} />)}
                    </div>
                    <div style={{ position: 'absolute', right: '32px', top: 0, bottom: 0, display: 'flex', gap: '12px', opacity: 0.15, pointerEvents: 'none' }}>
                        {[80, 60, 90].map((h, i) => <div key={i} style={{ width: '10px', height: `${h}%`, background: 'white', borderRadius: '99px' }} />)}
                    </div>

                    <div style={{ position: 'relative', zIndex: 1 }}>
                        <span style={{
                            background: 'rgba(255,255,255,0.2)', color: 'white',
                            padding: '6px 16px', borderRadius: '99px', fontSize: '12px', fontWeight: 700,
                            letterSpacing: '0.1em', display: 'inline-block', marginBottom: '20px',
                        }}>
                            ÚU ĐÃI ĐẶC BIỆT
                        </span>
                        <h2 style={{ fontSize: 'clamp(28px, 4vw, 44px)', fontWeight: 800, color: 'white', lineHeight: 1.3, marginBottom: '12px', fontFamily: "'Be Vietnam Pro', sans-serif" }}>
                            Miễn phí vận chuyển<br />
                            <span style={{ color: '#86c098' }}>cho đơn từ 500.000đ</span>
                        </h2>
                        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '14px', marginBottom: '32px' }}>
                            Free shipping on orders over 500,000 VND
                        </p>
                        <Link to="/products" style={{
                            background: 'white', color: '#1a3f28',
                            padding: '14px 36px', borderRadius: '14px',
                            fontWeight: 800, fontSize: '15px', textDecoration: 'none',
                            display: 'inline-flex', alignItems: 'center', gap: '8px',
                            boxShadow: '0 4px 20px rgba(0,0,0,0.2)',
                        }}>
                            Mua ngay — Shop Now →
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};