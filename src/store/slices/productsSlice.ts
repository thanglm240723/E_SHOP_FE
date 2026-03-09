import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { Category, PaginatedResponse, Product, ProductFilterParams } from '../../types';
import { productService } from '../../services/api/productService';

interface ProductsState {
    products: PaginatedResponse<Product> | null;
    featuredProducts: Product[];
    currentProduct: Product | null;
    categories: Category[];
    filters: ProductFilterParams;
    loading: boolean;
    error: string | null;
}

const initialState: ProductsState = {
    products: null,
    featuredProducts: [],
    currentProduct: null,
    categories: [],
    filters: { pageNumber: 1, pageSize: 12 },
    loading: false,
    error: null,
};

export const fetchProducts = createAsyncThunk('products/fetchAll', async (params: ProductFilterParams, { rejectWithValue }) => {
    try {
        const res = await productService.getProducts(params);
        if (!res.success) return rejectWithValue(res.message);
        return res.data!;
    } catch (e: any) { return rejectWithValue(e.message); }
});

export const fetchFeaturedProducts = createAsyncThunk('products/fetchFeatured', async (_, { rejectWithValue }) => {
    try {
        const res = await productService.getProducts({ pageNumber: 1, pageSize: 8 });
        if (!res.success) return rejectWithValue(res.message);
        return res.data!.items;
    } catch (e: any) { return rejectWithValue(e.message); }
});

export const fetchProductById = createAsyncThunk('products/fetchById', async (id: number, { rejectWithValue }) => {
    try {
        const res = await productService.getProductById(id);
        if (!res.success) return rejectWithValue(res.message);
        return res.data!;
    } catch (e: any) { return rejectWithValue(e.message); }
});

export const fetchCategories = createAsyncThunk('products/fetchCategories', async (_, { rejectWithValue }) => {
    try {
        const res = await productService.getCategories();
        if (!res.success) return rejectWithValue(res.message);
        return res.data!;
    } catch (e: any) { return rejectWithValue(e.message); }
});

const productsSlice = createSlice({
    name: 'products',
    initialState,
    reducers: {
        setFilters: (state, action) => { state.filters = { ...state.filters, ...action.payload }; },
        clearFilters: (state) => { state.filters = { pageNumber: 1, pageSize: 12 }; },
        clearCurrentProduct: (state) => { state.currentProduct = null; },
    },
    extraReducers: (builder) => {
        builder
            .addCase(fetchProducts.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(fetchProducts.fulfilled, (state, action) => { state.loading = false; state.products = action.payload; })
            .addCase(fetchProducts.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })
            .addCase(fetchFeaturedProducts.fulfilled, (state, action) => { state.featuredProducts = action.payload; })
            .addCase(fetchProductById.pending, (state) => { state.loading = true; })
            .addCase(fetchProductById.fulfilled, (state, action) => { state.loading = false; state.currentProduct = action.payload; })
            .addCase(fetchProductById.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })
            .addCase(fetchCategories.fulfilled, (state, action) => { state.categories = action.payload; });
    },
});

export const { setFilters, clearFilters, clearCurrentProduct } = productsSlice.actions;
export default productsSlice.reducer;