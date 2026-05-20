import { createSlice } from '@reduxjs/toolkit';
import { mockOrders, mockStats } from '../../data/mockData';

const initialState = {
  orders: mockOrders,
  stats: mockStats,
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    updateOrderStatus: (state, action) => {
      const { id, status } = action.payload;
      const order = state.orders.find((o) => o.id === id);
      if (order) {
        order.status = status;
      }
    },
  },
});

export const { updateOrderStatus } = ordersSlice.actions;
export default ordersSlice.reducer;
