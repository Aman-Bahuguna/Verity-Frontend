import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import {
  fetchCurrentUserApi,
  loginApi,
  logoutApi,
  registerApi,
} from "../../api/auth.api";
import { extractApiError } from "../../api/client";

export const bootstrapAuth = createAsyncThunk(
  "auth/bootstrap",
  async (_, { rejectWithValue }) => {
    try {
      return await fetchCurrentUserApi();
    } catch (err) {
      return rejectWithValue(err?.response?.status === 401 ? null : extractApiError(err));
    }
  }
);

export const signInUser = createAsyncThunk(
  "auth/signIn",
  async (credentials, { rejectWithValue }) => {
    try {
      return await loginApi(credentials);
    } catch (err) {
      return rejectWithValue(extractApiError(err, "Unable to sign in."));
    }
  }
);

export const signUpUser = createAsyncThunk(
  "auth/signUp",
  async (payload, { rejectWithValue }) => {
    try {
      return await registerApi(payload);
    } catch (err) {
      return rejectWithValue(extractApiError(err, "Unable to create account."));
    }
  }
);

export const signOutUser = createAsyncThunk("auth/signOut", async () => {
  await logoutApi().catch(() => {});
  return null;
});

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: null,
    usage: null,
    initialized: false,
    pending: false,
    error: null,
  },
  reducers: {
    clearAuthError(state) {
      state.error = null;
    },
    incrementLocalQueryCount(state) {
      if (state.usage) {
        state.usage.queriesCount = (state.usage.queriesCount || 0) + 1;
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(bootstrapAuth.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.usage = action.payload.usage;
        state.initialized = true;
      })
      .addCase(bootstrapAuth.rejected, (state) => {
        state.user = null;
        state.usage = null;
        state.initialized = true;
      })
      .addCase(signInUser.pending, (state) => {
        state.pending = true;
        state.error = null;
      })
      .addCase(signInUser.fulfilled, (state, action) => {
        state.pending = false;
        state.user = action.payload.user;
        state.usage = action.payload.usage;
        state.initialized = true;
      })
      .addCase(signInUser.rejected, (state, action) => {
        state.pending = false;
        state.error = action.payload;
      })
      .addCase(signUpUser.pending, (state) => {
        state.pending = true;
        state.error = null;
      })
      .addCase(signUpUser.fulfilled, (state, action) => {
        state.pending = false;
        state.user = action.payload.user;
        state.usage = action.payload.usage;
        state.initialized = true;
      })
      .addCase(signUpUser.rejected, (state, action) => {
        state.pending = false;
        state.error = action.payload;
      })
      .addCase(signOutUser.fulfilled, (state) => {
        state.user = null;
        state.usage = null;
        state.pending = false;
        state.error = null;
      });
  },
});

export const { clearAuthError, incrementLocalQueryCount } = authSlice.actions;
export default authSlice.reducer;
