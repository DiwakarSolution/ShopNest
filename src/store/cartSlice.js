import { createSlice } from "@reduxjs/toolkit";

const load = () => {
  try {
    return JSON.parse(localStorage.getItem("cart")) || [];
  } catch {
    return [];
  }
};

const slice = createSlice({
  name: "cart",
  initialState: load(),
  reducers: {
    addToCart: (s, { payload: { id, title, price, thumbnail } }) => {
      const item = s.find((i) => i.id === id);
      if (item) item.qty++;
      else s.push({ id, title, price, thumbnail, qty: 1 });
    },
    changeQty: (s, { payload }) => {
      const item = s.find((i) => i.id === payload.id);
      if (item) item.qty = Math.max(1, item.qty + payload.by);
    },
    removeFromCart: (s, { payload }) => s.filter((i) => i.id !== payload),
  },
});
export const { addToCart, changeQty, removeFromCart } = slice.actions;
export const selectCount = (s) => s.cart.reduce((n, i) => n + i.qty, 0);
export const selectTotal = (s) =>
  s.cart.reduce((n, i) => n + i.qty * i.price, 0);
export default slice.reducer;
