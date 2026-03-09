import { ProductCard } from './ProductCard';
import type { Product } from '../../types';
import { Loading } from '../common/Loading';

interface ProductListProps {
    products: Product[];
    loading?: boolean;
}

export const ProductList = ({ products, loading }: ProductListProps) => {
    if (loading) return (
        <div className="min-h-[300px] flex items-center justify-center">
            <Loading size="lg" text="Đang tải sản phẩm..." />
        </div>
    );

    if (products.length === 0) return (
        <div className="min-h-[300px] flex flex-col items-center justify-center text-stone-400 gap-4">
            <svg viewBox="0 0 24 24" className="w-16 h-16 fill-current text-green-200">
                <path d="M12 2C10 5 8 6 8 10c0 2.5 1.5 4.5 4 5.5V22h0V15.5c2.5-1 4-3 4-5.5 0-4-2-5-4-8z" />
            </svg>
            <div className="text-center">
                <p className="font-medium text-stone-600">Không tìm thấy sản phẩm</p>
                <p className="text-sm mt-1">No products found</p>
            </div>
        </div>
    );

    return (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {products.map(product => <ProductCard key={product.id} product={product} />)}
        </div>
    );
};