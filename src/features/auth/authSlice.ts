import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { authApi } from './authApi';
import { AuthState, LoginCredentials, UserProfile } from './authTypes';

const initialState: AuthState = {
  user: authApi.getDefaultUser(),
  isAuthenticated: true,
  status: 'succeeded',
  error: null,
};

export const loginResearcher = createAsyncThunk(
  'auth/loginResearcher',
  async (credentials: LoginCredentials) => authApi.login(credentials)
);

export const updateResearcherProfile = createAsyncThunk(
  'auth/updateResearcherProfile',
  async (profile: UserProfile) => authApi.updateProfile(profile)
);

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.isAuthenticated = false;
      state.status = 'idle';
      state.error = null;
    },
    clearAuthError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginResearcher.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loginResearcher.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload;
        state.isAuthenticated = true;
      })
      .addCase(loginResearcher.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Authentication failed';
      })
      .addCase(updateResearcherProfile.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(updateResearcherProfile.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.user = action.payload;
      })
      .addCase(updateResearcherProfile.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message ?? 'Profile update failed';
      });
  },
});

export const { logout, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
