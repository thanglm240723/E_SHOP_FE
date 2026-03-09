import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store/store';
import { fetchProducts, fetchCategories, setFilters } from '../store/slices/productsSlice';
import { ProductList } from '../components/product/ProductList';
import { useDebounce } from '../hooks/useDebounce';

export const ProductsPage = () => {
    const dispatch = useAppDispatch();
    const { products, categories, loading, filters } = useAppSelector(s => s.products);
    const [searchParams, setSearchParams] = useSearchParams();
    const [search, setSearch] = useState('');
    const debouncedSearch = useDebounce(search, 500);

    useEffect(() => { dispatch(fetchCategories()); }, [dispatch]);

    useEffect(() => {
        const catId = searchParams.get('categoryId');
        const params = { ...filters, searchTerm: debouncedSearch || undefined, categoryId: catId ? Number(catId) : undefined };
        dispatch(setFilters(params));
        dispatch(fetchProducts(params));
    }, [debouncedSearch, searchParams]);

    const handleCategoryChange = (catId?: number) => {
        const params = new URLSearchParams(searchParams);
        if (catId) params.set('categoryId', String(catId));
        else params.delete('categoryId');
        params.delete('page');
        setSearchParams(params);
    };

    const handlePageChange = (page: number) => {
        const newFilters = { ...filters, pageNumber: page };
        dispatch(setFilters(newFilters));
        dispatch(fetchProducts(newFilters));
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const activeCatId = searchParams.get('categoryId') ? Number(searchParams.get('categoryId')) : undefined;

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-stone-800" style={{ fontFamily: 'Georgia, serif' }}>Sản phẩm</h1>
                <p className="text-stone-400 text-sm mt-1">All Products — {products?.totalCount ?? 0} items</p>
            </div>

            {/* Search & Filter Bar */}
            <div className="bg-white rounded-2xl border border-stone-100 shadow-sm p-4 mb-6 flex flex-col sm:flex-row gap-4">
                {/* Search */}
                <div className="relative flex-1">
                    <svg className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Tìm kiếm sản phẩm... Search products..."
                        className="w-full pl-10 pr-4 py-2.5 border border-stone-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent" />
                    {search && (
                        <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    )}
                </div>
            </div>

            {/* Categories filter */}
            <div className="flex gap-2 flex-wrap mb-6">
                <button onClick={() => handleCategoryChange()}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${!activeCatId ? 'bg-green-600 text-white shadow-sm' : 'bg-white border border-stone-200 text-stone-600 hover:border-green-400 hover:text-green-700'}`}>
                    Tất cả
                </button>
                {categories.map(cat => (
                    <button key={cat.id} onClick={() => handleCategoryChange(cat.id)}
                        className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${activeCatId === cat.id ? 'bg-green-600 text-white shadow-sm' : 'bg-white border border-stone-200 text-stone-600 hover:border-green-400 hover:text-green-700'}`}>
                        {cat.categoryName} <span className="text-xs opacity-60 ml-0.5">{cat.productCount}</span>
                    </button>
                ))}
            </div>

            {/* Products */}
            <ProductList products={products?.items ?? []} loading={loading} />

            {/* Pagination */}
            {products && products.totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-10">
                    <button onClick={() => handlePageChange(products.pageNumber - 1)} disabled={!products.hasPrevious}
                        className="px-4 py-2 rounded-xl text-sm font-medium border border-stone-200 disabled:opacity-40 hover:border-green-400 hover:text-green-600 transition-all">
                        ← Trước
                    </button>
                    {Array.from({ length: products.totalPages }, (_, i) => i + 1).map(p => (
                        <button key={p} onClick={() => handlePageChange(p)}
                            className={`w-10 h-10 rounded-xl text-sm font-medium transition-all ${p === products.pageNumber ? 'bg-green-600 text-white shadow-sm' : 'border border-stone-200 hover:border-green-400 hover:text-green-600'}`}>
                            {p}
                        </button>
                    ))}
                    <button onClick={() => handlePageChange(products.pageNumber + 1)} disabled={!products.hasNext}
                        className="px-4 py-2 rounded-xl text-sm font-medium border border-stone-200 disabled:opacity-40 hover:border-green-400 hover:text-green-600 transition-all">
                        Sau →
                    </button>
                </div>
            )}
        </div>
    );
};