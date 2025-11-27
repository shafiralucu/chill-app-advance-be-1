import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

// 🔴 For now, we call backend directly on port 5000
const BASE_URL = "http://localhost:5000/api";

export const register = createAsyncThunk(
  "auth/register",
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await axios.post(`${BASE_URL}/register`, payload);
      console.log("REGISTER RESPONSE:", data);
      return data;
    } catch (err) {
      console.error("Register error:", err);
      if (err.response?.data?.error) {
        return rejectWithValue(err.response.data.error);
      }
      return rejectWithValue(err.message || "Network Error");
    }
  }
);

export const login = createAsyncThunk(
  "auth/login",
  async (payload, { rejectWithValue }) => {
    try {
      const { data } = await axios.post(`${BASE_URL}/login`, payload);
      // expect { token: "..." }
      if (data.token) {
        localStorage.setItem("token", data.token);
      }
      return data;
    } catch (err) {
      console.error("Login error:", err);
      if (err.response?.data?.error) {
        return rejectWithValue(err.response.data.error);
      }
      return rejectWithValue(err.message || "Login failed");
    }
  }
);

const slice = createSlice({
  name: "auth",
  initialState: {
    token: localStorage.getItem("token"),
    message: null,
    error: null,
  },
  reducers: {
    // 👇 this is the logout that Navbar.jsx expects
    logout(state) {
      state.token = null;
      localStorage.removeItem("token");
    },
    setToken(state, action) {
      state.token = action.payload;
      localStorage.setItem("token", action.payload);
    },
  },
  extraReducers: (builder) => {
    builder
      // REGISTER
      .addCase(register.fulfilled, (state, action) => {
        state.message =
          action.payload?.message || "Registered successfully.";
        state.error = null;
      })
      .addCase(register.rejected, (state, action) => {
        state.error = action.payload || "Register failed";
        state.message = null;
      })

      // LOGIN
      .addCase(login.fulfilled, (state, action) => {
        if (action.payload?.token) {
          state.token = action.payload.token;
        }
        state.error = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.error = action.payload || "Login failed";
      });
  },
});

// 👇 make logout & setToken available as named exports
export const { logout, setToken } = slice.actions;

// 👇 default export for the reducer
export default slice.reducer;
