import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Role } from '@types';

export interface AuthState {
  isAuthenticated: boolean;
  accessToken?: string;
  mobile?: string;
  role: Role;
}

const initialState: AuthState = {
  isAuthenticated: false,
  accessToken: undefined,
  mobile: undefined,
  role: 'Farmer'
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setMobile(state, action: PayloadAction<string | undefined>) {
      state.mobile = action.payload;
    },
    setRole(state, action: PayloadAction<Role>) {
      state.role = action.payload;
    },
    setAuthenticated(state, action: PayloadAction<{ token: string }>) {
      state.isAuthenticated = true;
      state.accessToken = action.payload.token;
    },
    logout(state) {
      state.isAuthenticated = false;
      state.accessToken = undefined;
    }
  }
});

export const { setMobile, setRole, setAuthenticated, logout } = authSlice.actions;
export default authSlice.reducer;
