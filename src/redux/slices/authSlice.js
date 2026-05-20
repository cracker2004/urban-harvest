import { createSlice } from '@reduxjs/toolkit';
import { mockUser } from '../../data/mockData';

const initialState = {
  user: null,
  isAuthenticated: false,
  rememberMe: false,
  error: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action) => {
      const { email, password, rememberMe } = action.payload;
      if (email === 'admin@urbanharvest.com' && password === 'password123') {
        state.user = mockUser;
        state.isAuthenticated = true;
        state.rememberMe = rememberMe;
        state.error = null;
      } else {
        state.error = 'Invalid email or password';
      }
    },
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.rememberMe = false;
      state.error = null;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
});

export const { login, logout, clearError } = authSlice.actions;
export default authSlice.reducer;
