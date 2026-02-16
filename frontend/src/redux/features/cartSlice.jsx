import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "../../axios/config";
import { toast } from "react-toastify";

// Helper function to handle errors (to keep code clean)
const handleError = (error, rejectWithValue, defaultMsg) => {
  const msg = error.response?.data?.message || defaultMsg;
  toast.error(msg);
  return rejectWithValue(error.response?.data);
};

export const addToCart = createAsyncThunk(
  "cart/addToCart",
  async (productId, { rejectWithValue }) => {
    try {
      const res = await axios.post("/cart/add-product", { productId });
      toast.success(res.data.message);
      return res.data.cart.products;
    } catch (error) {
      return handleError(error, rejectWithValue, "Failed to add to cart");
    }
  },
);

export const getCart = createAsyncThunk("cart/getCart", async (_, { rejectWithValue }) => {
  try {
    const res = await axios.get("/cart/get-product");
    return res.data.cart.products;
  } catch (error) {
    return rejectWithValue(error.response?.data);
  }
});

export const removeItem = createAsyncThunk("cart/removeItem", async (_id, { rejectWithValue }) => {
  try {
    const res = await axios.delete(`/cart/remove-item/${_id}`);
    toast.success(res.data.message);
    return res.data.cart?.products || [];
  } catch (error) {
    return handleError(error, rejectWithValue, "Remove failed");
  }
});

// Fixed Spelling: increaseQuantity
export const increaseQuantity = createAsyncThunk(
  "cart/increaseQuantity",
  async (_id, { rejectWithValue }) => {
    try {
      // Backend endpoint must match: /increase-quantity/:objectId
      const res = await axios.patch(`/cart/increaseQuantity/${_id}`);
      return res.data.cart.products;
    } catch (error) {
      return handleError(error, rejectWithValue, "Internal server error");
    }
  },
);

// Fixed Spelling: decreaseQuantity
export const decreaseQuantity = createAsyncThunk(
  "cart/decreaseQuantity",
  async (_id, { rejectWithValue }) => {
    try {
      // Backend endpoint must match: /decrease-quantity/:objectId
      const res = await axios.patch(`/cart/decreaseQuantity/${_id}`);
      return res.data.cart.products;
    } catch (error) {
      return handleError(error, rejectWithValue, "Internal server error");
    }
  },
);

const cartSlice = createSlice({
  name: "cart",
  initialState: {
    value: [],
    isLoading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Matchers can be used to reduce code, but let's stick to your structure for clarity
      .addCase(getCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.value = action.payload || [];
      })
      // Common logic for all successful updates
      .addMatcher(
        (action) => action.type.endsWith("/fulfilled") && action.type.startsWith("cart/"),
        (state, action) => {
          state.isLoading = false;
          state.value = action.payload;
        },
      )
      .addMatcher(
        (action) => action.type.endsWith("/pending") && action.type.startsWith("cart/"),
        (state) => {
          state.isLoading = true;
        },
      )
      .addMatcher(
        (action) => action.type.endsWith("/rejected") && action.type.startsWith("cart/"),
        (state, action) => {
          state.isLoading = false;
          state.error = action.payload;
        },
      );
  },
});

export default cartSlice.reducer;
