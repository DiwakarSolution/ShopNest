import { configureStore } from "@reduxjs/toolkit";
import products from "./productsSlice";
import cart from "./cartSlice";

const store = configureStore({ reducer: { products, cart } });
store.subscribe(() => {
  try {
    localStorage.setItem("cart", JSON.stringify(store.getState().cart));
  } catch {
    /* storage blocked */
  }
});
export default store;
