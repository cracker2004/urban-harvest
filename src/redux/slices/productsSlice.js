import { createSlice } from '@reduxjs/toolkit';
import { mockProducts } from '../../data/mockData';

const initialState = {
  products: mockProducts,
  searchQuery: '',
  filterStatus: 'all',
  filterCategory: 'all',
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addProduct: (state, action) => {
      const newId = Math.max(...state.products.map((p) => p.id)) + 1;
      state.products.push({ ...action.payload, id: newId, orders: 0 });
    },
    deleteProduct: (state, action) => {
      state.products = state.products.filter((p) => p.id !== action.payload);
    },
    toggleProductStatus: (state, action) => {
      const product = state.products.find((p) => p.id === action.payload);
      if (product) {
        product.status = product.status === 'available' ? 'out-of-stock' : 'available';
      }
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    setFilterStatus: (state, action) => {
      state.filterStatus = action.payload;
    },
    setFilterCategory: (state, action) => {
      state.filterCategory = action.payload;
    },
  },
});

export const {
  addProduct,
  deleteProduct,
  toggleProductStatus,
  setSearchQuery,
  setFilterStatus,
  setFilterCategory,
} = productsSlice.actions;
export default productsSlice.reducer;
