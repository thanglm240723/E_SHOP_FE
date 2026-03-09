import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/store';
import { formatCurrency, formatDate } from '../utils/formatCurrency';
import { PageLoading } from '../components/common/Loading';

export const OrderSuccessPage = () => {
    const navigate = useNavigate();
    const { currentOrder: order, loading } = useAppSelector(s => s.orders);

    // Nếu không có order (vd: truy cập trực tiếp URL), redirect về trang chủ
    useEffect(() => {
        if (!loading && !order) {
            navigate('/');
        }
    }, [order, loading]);

    if (loading) return <PageLoading />;
    if (!order) return null;

    return (
        <div className="max-w-2xl mx-auto px-4 py-12">
            {/* Success header */}
            <div className="text-center mb-8">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h1 className="text-3xl font-bold text-stone-800 mb-2" style={{ fontFamily: 'Georgia, serif' }}>
                    Đặt hàng thành công!
                </h1>
                <p className="text-stone-500">Order placed successfully 🎉</p>
                <div className="mt-3 inline-flex items-center gap-2 bg-green-50 border border-green-200 text-green-700 px-4 py-2 rounded-full text-sm font-medium">
                    📦 Mã đơn: <strong>{order.orderCode}</strong>
                </div>
            </div>

            <div className="bg-white rounded-2xl border border-stone-100 shadow-sm overflow-hidden mb-6">
                {/* Customer info */}
                <div className="px-6 py-5 border-b border-stone-100">
                    <h2 className="font-semibold text-stone-800 mb-3">Thông tin giao hàng</h2>
                    <div className="grid grid-cols-2 gap-3 text-sm">
                        <div><p className="text-stone-400">Người nhận</p><p className="font-medium text-stone-700">{order.customerName}</p></div>
                        <div><p className="text-stone-400">Điện thoại</p><p className="font-medium text-stone-700">{order.phone}</p></div>
                        <div className="col-span-2"><p className="text-stone-400">Địa chỉ</p><p className="font-medium text-stone-700">{order.address}</p></div>
                        {order.note && <div className="col-span-2"><p className="text-stone-400">Ghi chú</p><p className="font-medium text-stone-700">{order.note}</p></div>}
                        <div><p className="text-stone-400">Ngày đặt</p><p className="font-medium text-stone-700">{formatDate(order.createdAt)}</p></div>
                    </div>
                </div>

                {/* Items */}
                <div className="px-6 py-5 border-b border-stone-100">
                    <h2 className="font-semibold text-stone-800 mb-3">Sản phẩm</h2>
                    <div className="space-y-2.5">
                        {order.items.map(item => (
                            <div key={item.productId} className="flex justify-between text-sm">
                                <span className="text-stone-600">{item.productName} <span className="text-stone-400">x{item.quantity}</span></span>
                                <span className="font-medium text-stone-800">{formatCurrency(item.subTotal)}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Total */}
                <div className="px-6 py-4 bg-green-50 flex justify-between items-center">
                    <span className="font-bold text-stone-800">Tổng cộng</span>
                    <span className="font-bold text-green-700 text-xl">{formatCurrency(order.totalAmount)}</span>
                </div>
            </div>

            {/* Info */}
            <div className="bg-blue-50 border border-blue-100 rounded-2xl px-5 py-4 text-sm text-blue-700 mb-6">
                📧 Email xác nhận đã được gửi đến <strong>{order.email}</strong>. Chúng tôi sẽ liên hệ sớm!
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/products" className="flex-1 text-center py-3 px-6 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-xl transition-colors">
                    Tiếp tục mua sắm
                </Link>
                <Link
                    to={`/order-tracking?code=${order.orderCode}`}
                    className="flex-1 text-center py-3 px-6 border-2 border-green-600 text-green-600 hover:bg-green-50 font-semibold rounded-xl transition-colors"
                >
                    Tra cứu đơn hàng
                </Link>
            </div>
        </div>
    );
};