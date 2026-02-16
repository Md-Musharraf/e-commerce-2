import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "../../axios/config";
import { toast } from "react-toastify";

export const registerUser = createAsyncThunk(
  "/auth/register",
  async (formData, { rejectWithValue }) => {
    try {
      const { data } = await axios.post("/auth/register", formData);
      toast.success(data.message);
      return data.user;
    } catch (error) {
      toast.error(error.response.data.message);
      return rejectWithValue(error.response.data);
    }
  },
);

export const loginUser = createAsyncThunk("/auth/login", async (formData, { rejectWithValue }) => {
  try {
    const res = await axios.post("/auth/login", formData);
    toast.success(res.data.message);
    return res.data.user;
  } catch (error) {
    toast.error(error.response.data.message);
    return rejectWithValue(error.response.data);
  }
});

export const getUser = createAsyncThunk("/auth/user", async (_, { rejectWithValue }) => {
  try {
    const { data } = await axios.get("/auth/user");
    return data.user;
  } catch (error) {
    toast.error(error.response.data.message);
    return rejectWithValue(error.response.data);
  }
});

export const userLogout = createAsyncThunk("auth/logout", async (_, { rejectWithValue }) => {
  try {
    const res = await axios.post("/auth/logout", {});
    toast.success(res.data.message);
    return true;
  } catch (error) {
    toast.error(error.response.data.message);
    return rejectWithValue(error.response.data);
  }
});

const userSlice = createSlice({
  name: "user",
  initialState: {
    value: null,
    isLoading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(registerUser.fulfilled, (state, action) => {
        state.value = action.payload;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(loginUser.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.value = action.payload; // Login ke baad state mein user data daalna
        state.isLoading = false;
        state.error = null;
      })
      .addCase(getUser.fulfilled, (state, action) => {
        state.value = action.payload;
        state.isLoading = false;
        state.error = null;
      })
      .addCase(userLogout.fulfilled, (state) => {
        state.value = null;
        state.isLoading = false;
        state.error = null;
      });
  },
});

export default userSlice.reducer;
