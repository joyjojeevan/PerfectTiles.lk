import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../api';

export const fetchCart = createAsyncThunk('cart/fetch', async () => {
  const { data } = await api.get('/cart');
  return data;
});

export const addToCart = createAsyncThunk('cart/add', async ({ productId, quantity }) => {
  const { data } = await api.post('/cart', { productId, quantity });
  return data;
});

export const updateCart = createAsyncThunk('cart/update', async ({ productId, quantity }) => {
  const { data } = await api.put('/cart', { productId, quantity });
  return data;
});

export const removeFromCart = createAsyncThunk('cart/remove', async (productId) => {
  const { data } = await api.delete(`/cart/${productId}`);
  return data;
});

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [], status: 'idle', error: null },
  reducers: {
    clearCart(state) {
      state.items = [];
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.items = action.payload?.items || [];
      })
      .addCase(addToCart.fulfilled, (state, action) => {
        state.items = action.payload.items;
      })
      .addCase(updateCart.fulfilled, (state, action) => {
        state.items = action.payload.items;
      })
      .addCase(removeFromCart.fulfilled, (state, action) => {
        state.items = action.payload.items;
      });
  },
});

export const { clearCart } = cartSlice.actions;
export default cartSlice.reducer;


