import { createSlice } from '@reduxjs/toolkit';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { handleCreateProductApi } from '../../services/seller/sellerService.js';
import { handleGetProductsApi } from '../../services/seller/sellerService.js';

const initialState = {
  products: [],
  loading: false,
  error: null,
};

export const createProductThunk = createAsyncThunk(
  'product/createProduct',
  async (productData, { rejectWithValue,getState }) => {
    try {

      const accessToken = getState().auth.accessToken; // Access the token from the auth state
      const response = await handleCreateProductApi(productData,accessToken);
      const data = await response.json();
      console.log('API Response:', data); // Log the API response for debugging
      if (!response.ok) {
        throw new Error(data.message || 'Failed to create product');
      }
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const fetchProductsThunk = createAsyncThunk(
  'product/fetchProducts',
  async (_, { rejectWithValue,getState }) => {
    try {
      const accessToken = getState().auth.accessToken;
      const response = await handleGetProductsApi(accessToken);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Failed to fetch products');
      }
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const productSlice = createSlice({
  name: 'product',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createProductThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createProductThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.products = [...state.products, action.payload.product];
      })
      .addCase(createProductThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchProductsThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProductsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.products = action.payload.products;
      })
      .addCase(fetchProductsThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
  },
});

export default productSlice.reducer;