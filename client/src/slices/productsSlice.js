import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../api';

export const fetchProducts = createAsyncThunk('products/fetchAll', async (params = {}) => {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && v.length === 0)) {
      if (Array.isArray(v)) searchParams.append(k, v.join(',')); else searchParams.append(k, v);
    }
  });
  const qs = searchParams.toString();
  const { data } = await api.get(`/products${qs ? `?${qs}` : ''}`);
  return data;
});

export const fetchProductById = createAsyncThunk('products/fetchById', async (id) => {
  const { data } = await api.get(`/products/${id}`);
  return data;
});

export const fetchCategories = createAsyncThunk('products/fetchCategories', async () => {
  const { data } = await api.get('/products/meta/categories');
  return data;
});

const productsSlice = createSlice({
  name: 'products',
  initialState: { items: [], selected: null, status: 'idle', error: null, categories: [], filters: { q: '', category: [], sort: 'newest', minPrice: '', maxPrice: '' } },
  reducers: {
    setFilters(state, action) {
      state.filters = { ...state.filters, ...action.payload };
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.selected = action.payload;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload || [];
      });
  },
});

export const { setFilters } = productsSlice.actions;
export default productsSlice.reducer;


