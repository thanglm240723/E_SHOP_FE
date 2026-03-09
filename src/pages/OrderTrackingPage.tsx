import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/store';
import { trackOrder, clearTrackedOrder } from '../store/slices/ordersSlice';
import { ORDER_STATUS } from '../utils/constants';
import { formatCurrency, formatDate } from '../utils/formatCurrency';
import { Button } from '../components/common/Button';
import { Input } from '../components/common/Input';

export const OrderTrackingPage = () => {
    const dispatch = useAppDispatch();
    const { trackedOrder: order, loading, error } = useAppSelector(s => s.orders);
    const [searchParams] = useSearchParams();
    const [code, setCode] = useState('');

    // Auto-search nếu có ?code= trên URL (từ trang OrderSuccess)
    useEffect(() => {
        const codeFromUrl = searchParams.get('code');
        if (codeFromUrl) {
            setCode(codeFromUrl.toUpperCase());
            dispatch(trackOrder(codeFromUrl.toUpperCase()));
        }
        return () => { dispatch(clearTrackedOrder()); };
    }, []);

    const handleSearch = () => {
        if (code.trim()) {
            dispatch(clearTrackedOrder());
            dispatch(trackOrder(code.trim().toUpperCase()));
        }
    };

    const statusInfo = order ? ORDER_STATUS[order.status as keyof typeof ORDER_STATUS] : null;

    const steps = [
        { label: 'Chờ xác nhận', labelEn: 'Pending', icon: '📋' },
        { label: 'Đã xác nhận', labelEn: 'Confirmed', icon: '✅' },
        { label: 'Đang giao', labelEn: 'Shipping', icon: '🚚' },
        { label: 'Hoàn thành', labelEn: 'Completed', icon: '🎉' },
    ];

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
            {/* Header */}
            <div className="text-center mb-10">
                <div className="w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                </div>
                <h1 className="text-3xl font-bold text-stone-800" style={{ fontFamily: 'Georgia, serif' }}>Tra cứu đơn hàng</h1>
                <p className="text-stone-400 text-sm mt-1">Order Tracking</p>
            </div>

            {/* Search */}
            <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-6 mb-8">
                <div className="flex flex-col sm:flex-row gap-3">
                    <Input
                        value={code}
                        onChange={e => setCode(e.target.value.toUpperCase())}
                        placeholder="Nhập mã đơn hàng (VD: ORD20241201xxxx)"
                        className="flex-1"
                        onKeyDown={e => e.key === 'Enter' && handleSearch()}
                    />
                    <Button onClick={handleSearch} loading={loading} size="md" className="sm:w-32">
                        Tra cứu
                    </Button>
                </div>
                {error && <p className="text-red-500 text-sm mt-3">⚠️ {error}</p>}
            </div>

            {/* Result */}
            {order && (
                <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden">
                    {/* Status Header */}
                    <div className="bg-gradient-to-r from-green-600 to-green-700 px-6 py-5 text-white">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-green-200 text-xs mb-1">Mã đơn hàng</p>
                                <p className="font-bold text-xl">{order.orderCode}</p>
                            </div>
                            {statusInfo && (
                                <span className="px-3 py-1.5 rounded-full text-xs font-semibold bg-white/20 text-white">
                                    {statusInfo.label}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Progress */}
                    {order.status < 4 && (
                        <div className="px-6 py-6 border-b border-stone-100">
                            <div className="flex items-center justify-between relative">
                                <div className="absolute left-0 right-0 top-5 h-0.5 bg-stone-200">
                                    <div className="h-full bg-green-500 transition-all" style={{ width: `${(order.status / 3) * 100}%` }} />
                                </div>
                                {steps.map((step, i) => (
                                    <div key={i} className="flex flex-col items-center gap-2 relative z-10">
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-lg transition-all ${i <= order.status ? 'bg-green-500 shadow-md shadow-green-200' : 'bg-stone-100'}`}>
                                            {step.icon}
                                        </div>
                                        <span className={`text-[10px] font-medium text-center hidden sm:block ${i <= order.status ? 'text-green-700' : 'text-stone-400'}`}>
                                            {step.label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {order.status === 4 && (
                        <div className="px-6 py-4 border-b border-stone-100 bg-red-50 text-center">
                            <span className="text-red-500 font-medium text-sm">❌ Đơn hàng đã bị hủy</span>
                        </div>
                    )}

                    {/* Details */}
                    <div className="px-6 py-5 border-b border-stone-100">
                        <h3 className="font-semibold text-stone-800 mb-3 text-sm">Thông tin</h3>
                        <div className="grid grid-cols-2 gap-3 text-sm">
                            <div><p className="text-stone-400 text-xs">Người đặt</p><p className="font-medium">{order.customerName}</p></div>
                            <div><p className="text-stone-400 text-xs">Điện thoại</p><p className="font-medium">{order.phone}</p></div>
                            <div className="col-span-2"><p className="text-stone-400 text-xs">Địa chỉ</p><p className="font-medium">{order.address}</p></div>
                            <div><p className="text-stone-400 text-xs">Ngày đặt</p><p className="font-medium">{formatDate(order.createdAt)}</p></div>
                        </div>
                    </div>

                    {/* Items */}
                    <div className="px-6 py-5 border-b border-stone-100">
                        <h3 className="font-semibold text-stone-800 mb-3 text-sm">Sản phẩm</h3>
                        <div className="space-y-2">
                            {order.items.map(item => (
                                <div key={item.productId} className="flex justify-between text-sm">
                                    <span className="text-stone-600">{item.productName} <span className="text-stone-400">x{item.quantity}</span></span>
                                    <span className="font-medium">{formatCurrency(item.subTotal)}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="px-6 py-4 bg-green-50 flex justify-between items-center">
                        <span className="font-bold text-stone-800">Tổng cộng</span>
                        <span className="font-bold text-green-700 text-lg">{formatCurrency(order.totalAmount)}</span>
                    </div>
                </div>
            )}
        </div>
    );
};