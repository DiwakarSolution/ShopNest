import { useDispatch, useSelector } from "react-redux";
import { fetchProducts } from "../store/productsSlice";

export default function Status({ children }) {
  const dispatch = useDispatch();
  const { status, error } = useSelector((s) => s.products);
  if (status === "loading") return <p>Loading products…</p>;
  if (status === "failed")
    return (
      <p>
        {error}. Check your internet.{" "}
        <button onClick={() => dispatch(fetchProducts())}>Try again</button>
      </p>
    );
  return children;
}
