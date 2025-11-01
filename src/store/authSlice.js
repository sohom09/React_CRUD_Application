import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../api/axiosConfig";

export const loginUser = createAsyncThunk("auth/login", async ({ email, password }) => {
  const res = await api.post("/auth/login", { email, password });
  return res.data;
});

const slice = createSlice({
  name: "auth",
  initialState: { token: localStorage.getItem("token") || null, user: null },
  reducers: {
    logout(state) {
      state.token = null;
      localStorage.removeItem("token");
    }
  },
  extraReducers: (builder) => {
    builder.addCase(loginUser.fulfilled, (state, action) => {
      state.token = action.payload.token;
      state.user = action.payload.user;
      localStorage.setItem("token", action.payload.token);
    });
  }
});

export const { logout } = slice.actions;
export default slice.reducer;
