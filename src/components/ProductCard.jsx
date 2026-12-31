import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";
import { addToCart } from "../store/cartSlice";

export default function ProductCard({ product }) {
  const dispatch = useDispatch();
  return (
    <article className="card">
      <Link to={`/products/${product.id}`}>
        <img src={product.thumbnail} alt={product.title} loading="lazy" />
        <h3>{product.title}</h3>
      </Link>
      <small>
        {product.category}, rated {product.rating}/5
      </small>
      <b>${product.price}</b>
      <button onClick={() => dispatch(addToCart(product))}>Add to cart</button>
    </article>
  );
}
