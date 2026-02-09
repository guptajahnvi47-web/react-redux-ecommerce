import { createAsyncThunk, createSlice, PayloadAction } from '@reduxjs/toolkit';
import axios from 'axios';

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

export interface ProductsState {
  items: Product[];
  total: number;
  categories: string[];
  loading: boolean;
  error: string | null;
  selectedCategory: string;
  page: number;
  limit: number;
}

const initialState: ProductsState = {
  items: [],
  total: 0,
  categories: [],
  loading: false,
  error: null,
  selectedCategory: 'all',
  page: 1,
  limit: 12,
};

interface FetchProductsArgs {
  page?: number;
  category?: string;
}

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async (args: FetchProductsArgs | undefined, { rejectWithValue, getState }) => {
    try {
      const state = getState() as { products: ProductsState };
      const page = args?.page ?? state.products.page;
      const category = args?.category ?? state.products.selectedCategory;
      const limit = state.products.limit;
      const skip = (page - 1) * limit;

      let url: string;
      if (category && category !== 'all') {
        url = `https://dummyjson.com/products/category/${encodeURIComponent(
          category
        )}?limit=${limit}&skip=${skip}`;
      } else {
        url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
      }

      const response = await axios.get(url);
      return {
        items: response.data.products,
        total: response.data.total,
        page,
        category,
      };
    } catch (error: any) {
      const message = error?.response?.data?.message || 'Failed to load products.';
      return rejectWithValue(message);
    }
  }
);

export const fetchCategories = createAsyncThunk(
  'products/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get<string[]>(
        'https://dummyjson.com/products/categories'
      );
      return response.data;
    } catch (error: any) {
      const message = error?.response?.data?.message || 'Failed to load categories.';
      return rejectWithValue(message);
    }
  }
);

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setCategory(state, action: PayloadAction<string>) {
      state.selectedCategory = action.payload;
      state.page = 1;
    },
    setPage(state, action: PayloadAction<number>) {
      state.page = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchProducts.fulfilled,
        (
          state,
          action: PayloadAction<{
            items: Product[];
            total: number;
            page: number;
            category?: string;
          }>
        ) => {
          state.loading = false;
          state.items = action.payload.items;
          state.total = action.payload.total;
          state.page = action.payload.page;
          if (action.payload.category !== undefined) {
            state.selectedCategory = action.payload.category;
          }
        }
      )
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = (action.payload as string) || 'Failed to load products.';
      })
      .addCase(fetchCategories.fulfilled, (state, action: PayloadAction<string[]>) => {
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.error = (action.payload as string) || 'Failed to load categories.';
      });
  },
});

export const { setCategory, setPage } = productsSlice.actions;

export default productsSlice.reducer;

