import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// API Call using createAsyncThunk
export const fetchProducts = createAsyncThunk('products/fetch', async () => {
  const response = await fetch('https://fakestoreapi.com/products?limit=5');
  const data = await response.json();
  return data;
});

const productSlice = createSlice({
  name: 'products',
  initialState: { data: [], status: 'idle' },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading';
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = 'success';
        state.data = action.payload;
      })
      .addCase(fetchProducts.rejected, (state) => {
        state.status = 'error';
      });
  }
});

export default productSlice.reducer;