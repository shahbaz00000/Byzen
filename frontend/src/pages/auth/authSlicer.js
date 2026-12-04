import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { handleSignupApi } from "../../services/auth/authServices";
import { handleLoginApi } from "../../services/auth/authServices";
import { handleRefreshApi } from "../../services/auth/authServices";
import { handleLogoutApi } from "../../services/auth/authServices";

const initialState = {
  isLoggedIn: false,
  userType: null,
  accessToken: null,
  isLoading: false,
  error: null,
  isCheckingAuth: true, // New state to track if the app is checking for an existing session
};

export const signupthunk = createAsyncThunk(
  "auth/signup",
  async (userData, { rejectWithValue }) => {
    try {
      const response = await handleSignupApi(userData);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || data.errorMessage || 'Signup failed');
      }
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const loginthunk = createAsyncThunk(
  "auth/login",
  async (userData, { rejectWithValue }) => {  
    try{
      const response = await handleLoginApi(userData);
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.errorMessage || 'Login failed');
      }
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const refreshThunk = createAsyncThunk(
  "auth/refresh",
  async (_, { rejectWithValue }) => {
    try {
      const response = await handleRefreshApi();
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.errorMessage || 'Refresh failed');
      }
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const logoutThunk = createAsyncThunk(
  "auth/logout",
  async (_, { rejectWithValue }) => {
    try {
      const response = await handleLogoutApi();
      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.errorMessage || 'Logout failed');
      }
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers:{},
  extraReducers: (builder) => {
    builder
      .addCase(signupthunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(signupthunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isLoggedIn = true;
        state.accessToken = action.payload.accessToken;
        state.userType = action.payload.userType;
      })
      .addCase(signupthunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(loginthunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginthunk.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isLoggedIn = true;
        state.accessToken = action.payload.accessToken;
        state.userType = action.payload.userType;
      })
      .addCase(loginthunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(refreshThunk.pending, (state) => {
        state.isCheckingAuth = true;
        state.error = null;
      })
      .addCase(refreshThunk.fulfilled, (state, action) => {
        state.isCheckingAuth = false;
        state.isLoggedIn = true;
        state.accessToken = action.payload.accessToken;
        state.userType = action.payload.userType;
      })
      .addCase(refreshThunk.rejected, (state, action) => {
        state.isCheckingAuth = false;
        state.error = action.payload;
      })
      .addCase(logoutThunk.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(logoutThunk.fulfilled, (state) => {
        state.isLoading = false;
        state.isLoggedIn = false;
        state.userType = null;
        state.isCheckingAuth = false; // Reset the checking auth state on logout
      })
      .addCase(logoutThunk.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export default authSlice.reducer;