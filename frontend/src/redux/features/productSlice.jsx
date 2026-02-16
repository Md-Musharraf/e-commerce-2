import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "../../axios/config";
import { toast } from "react-toastify";

export const fetchProduct = createAsyncThunk("/product", async (_, { rejectWithValue }) => {
  try {
    const { data } = await axios.get("/product");
    return data.product;
  } catch (error) {
    toast.error(error.response.data.message);
    return rejectWithValue(error.response.data);
  }
});

const productSlice = createSlice({
  name: "product",
  initialState: {
    value: [],
    isLoading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProduct.pending, (state, action) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchProduct.fulfilled, (state, action) => {
        state.value = action.payload;
        state.isLoading = false;
        state.error = null;
      });
  },
});

export default productSlice.reducer;
