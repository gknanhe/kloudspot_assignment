import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { apiRequest } from "../../../services/api";

const STORAGE_KEY = "crowd-management-auth";

function readStoredAuth() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  } catch {
    return null;
  }
}

const storedAuth = readStoredAuth();

function getAuthData(response) {
  const data = response?.data ?? response ?? {};
  return {
    user: data.user ?? data.profile ?? null,
    token:  data.token ?? data.access_token ?? null,
  };
}

export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }, { rejectWithValue }) => {
    try {
      const response = await apiRequest("/auth/login", {
        method: "POST",
        body: { email, password },
      });
      const auth = getAuthData(response);
      if (auth.token) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
      }
      return response;
    } catch (error) {
      return rejectWithValue(error.message || "Unable to sign in. Please try again.");
    }
  },
);

export const logout = createAsyncThunk("auth/logout", async () => {
  localStorage.removeItem(STORAGE_KEY);
});

const authSlice = createSlice({
  name: "auth",
  initialState: {
    user: storedAuth?.user ?? null,
    token: storedAuth?.token ?? null,
    status: "idle",
    error: null,
  },
  reducers: {
    sessionExpired(state) {
      state.user = null;
      state.token = null;
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(login.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        const { user, token } = getAuthData(action.payload);
        state.status = "succeeded";
        state.user = user;
        state.token = token;
        state.error = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.payload || action.error.message;
      })
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
        state.token = null;
        state.status = "idle";
        state.error = null;
      });
  },
});

export const { sessionExpired } = authSlice.actions;
export default authSlice.reducer;
