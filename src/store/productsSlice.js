import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getProducts } from "../services/api";

export const fetchProducts = createAsyncThunk("products/fetch", getProducts);

const slice = createSlice({
  name: "products",
  initialState: { items: [], status: "loading", error: null },
  reducers: {},
  extraReducers: (b) => {
    b.addCase(fetchProducts.pending, (s) => {
      s.status = "loading";
    });
    b.addCase(fetchProducts.fulfilled, (s, a) => {
      s.status = "done";
      s.items = a.payload;
    });
    b.addCase(fetchProducts.rejected, (s, a) => {
      s.status = "failed";
      s.error = a.error.message;
    });
  },
});
export default slice.reducer;
