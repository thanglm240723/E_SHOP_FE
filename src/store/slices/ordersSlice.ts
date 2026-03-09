import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import type { CreateOrderRequest, Order } from '../../types';
import { orderService } from '../../services/api/orderService';

interface OrdersState {
    currentOrder: Order | null;
    trackedOrder: Order | null;
    loading: boolean;
    error: string | null;
    success: boolean;
}

const initialState: OrdersState = {
    currentOrder: null,
    trackedOrder: null,
    loading: false,
    error: null,
    success: false,
};

export const createOrder = createAsyncThunk('orders/create', async (request: CreateOrderRequest, { rejectWithValue }) => {
    try {
        const res = await orderService.createOrder(request);
        if (!res.success) return rejectWithValue(res.message);
        return res.data!;
    } catch (e: any) { return rejectWithValue(e.message); }
});

export const trackOrder = createAsyncThunk('orders/track', async (orderCode: string, { rejectWithValue }) => {
    try {
        const res = await orderService.trackOrder(orderCode);
        if (!res.success) return rejectWithValue(res.message);
        return res.data!;
    } catch (e: any) { return rejectWithValue(e.message); }
});

const ordersSlice = createSlice({
    name: 'orders',
    initialState,
    reducers: {
        resetOrder: (state) => { state.currentOrder = null; state.success = false; state.error = null; },
        clearTrackedOrder: (state) => { state.trackedOrder = null; state.error = null; },
    },
    extraReducers: (builder) => {
        builder
            .addCase(createOrder.pending, (state) => { state.loading = true; state.error = null; state.success = false; })
            .addCase(createOrder.fulfilled, (state, action) => { state.loading = false; state.currentOrder = action.payload; state.success = true; })
            .addCase(createOrder.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; })
            .addCase(trackOrder.pending, (state) => { state.loading = true; state.error = null; })
            .addCase(trackOrder.fulfilled, (state, action) => { state.loading = false; state.trackedOrder = action.payload; })
            .addCase(trackOrder.rejected, (state, action) => { state.loading = false; state.error = action.payload as string; });
    },
});

export const { resetOrder, clearTrackedOrder } = ordersSlice.actions;
export default ordersSlice.reducer;