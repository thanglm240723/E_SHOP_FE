import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/store';
import { selectCartCount, toggleCart } from '../../store/slices/cartSlice';

export const Header = () => {
    const dispatch = useAppDispatch();
    const cartCount = useAppSelector(selectCartCount);
    const [menuOpen, setMenuOpen] = useState(false);
    const location = useLocation();

    const navLinks = [
        { to: '/', vi: 'Trang chủ', en: 'Home' },
        { to: '/products', vi: 'Sản phẩm', en: 'Products' },
        { to: '/order-tracking', vi: 'Tra cứu', en: 'Track Order' },
    ];

    return (
        <header style={{
            position: 'sticky', top: 0, zIndex: 50,
            background: 'rgba(255,255,255,0.97)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid #e8f5e9',
            boxShadow: '0 1px 12px rgba(45,110,68,0.06)',
            fontFamily: "'Be Vietnam Pro', sans-serif",
        }}>
            <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 32px', height: '64px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

                {/* Logo */}
                <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{
                        width: '38px', height: '38px',
                        background: 'linear-gradient(135deg, #2d6e44, #3d8a58)',
                        borderRadius: '12px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        boxShadow: '0 2px 10px rgba(45,110,68,0.3)',
                        fontSize: '18px',
                    }}>
                        🎋
                    </div>
                    <div>
                        <div style={{ fontWeight: 800, fontSize: '18px', color: '#0d2818', lineHeight: 1.1, letterSpacing: '-0.02em' }}>
                            SoiTrend
                        </div>
                        <div style={{ fontSize: '9px', color: '#8aab95', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
                            Bamboo Fashion
                        </div>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <nav style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                    {navLinks.map(({ to, vi, en }) => {
                        const isActive = location.pathname === to;
                        return (
                            <Link key={to} to={to} style={{
                                textDecoration: 'none',
                                padding: '8px 16px', borderRadius: '10px',
                                background: isActive ? '#f0f7f0' : 'transparent',
                                transition: 'all 0.15s',
                            }}>
                                <div style={{ fontWeight: 600, fontSize: '14px', color: isActive ? '#2d6e44' : '#374151', lineHeight: 1.2 }}>{vi}</div>
                                <div style={{ fontSize: '10px', color: isActive ? '#86c098' : '#9ca3af', lineHeight: 1.2 }}>{en}</div>
                            </Link>
                        );
                    })}
                </nav>

                {/* Cart */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <button
                        onClick={() => dispatch(toggleCart())}
                        style={{
                            position: 'relative', background: '#f0f7f0',
                            border: 'none', cursor: 'pointer',
                            width: '44px', height: '44px', borderRadius: '12px',
                            display: 'flex', alignItems: 'center', justifyContent: 'center',
                            transition: 'all 0.15s',
                        }}
                        title="Giỏ hàng"
                    >
                        <svg width="22" height="22" fill="none" stroke="#2d6e44" strokeWidth={2} viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                        </svg>
                        {cartCount > 0 && (
                            <span style={{
                                position: 'absolute', top: '-4px', right: '-4px',
                                width: '20px', height: '20px',
                                background: '#2d6e44', color: 'white',
                                borderRadius: '50%', fontSize: '10px', fontWeight: 800,
                                display: 'flex', alignItems: 'center', justifyContent: 'center',
                                border: '2px solid white',
                            }}>
                                {cartCount > 9 ? '9+' : cartCount}
                            </span>
                        )}
                    </button>

                    {/* Mobile menu btn */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        style={{
                            display: 'none', background: 'none', border: 'none', cursor: 'pointer',
                            padding: '8px',
                        }}
                        className="mobile-menu-btn"
                    >
                        <svg width="22" height="22" fill="none" stroke="#374151" strokeWidth={2} viewBox="0 0 24 24">
                            {menuOpen
                                ? <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                : <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                            }
                        </svg>
                    </button>
                </div>
            </div>

            {/* Mobile Nav */}
            {menuOpen && (
                <div style={{ borderTop: '1px solid #e8f5e9', padding: '12px 32px 16px', background: 'white' }}>
                    {navLinks.map(({ to, vi }) => (
                        <Link key={to} to={to} onClick={() => setMenuOpen(false)} style={{
                            display: 'block', padding: '12px 16px',
                            color: '#374151', fontWeight: 600, fontSize: '14px',
                            textDecoration: 'none', borderRadius: '10px',
                        }}>
                            {vi}
                        </Link>
                    ))}
                </div>
            )}
        </header>
    );
};