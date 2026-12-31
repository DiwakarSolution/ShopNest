import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import {
  changeQty,
  removeFromCart,
  selectCount,
  selectTotal,
} from "../store/cartSlice";

export default function Cart() {
  const dispatch = useDispatch();
  const cart = useSelector((s) => s.cart);
  const count = useSelector(selectCount);
  const total = useSelector(selectTotal);
  if (!cart.length)
    return (
      <p>
        Your cart is empty. <Link to="/products">Browse products</Link>
      </p>
    );
  return (
    <>
      <h1>Your cart</h1>
      {cart.map((i) => (
        <div className="row" key={i.id}>
          <img src={i.thumbnail} alt="" />
          <span>
            {i.title}
            <br />
            <b>${(i.price * i.qty).toFixed(2)}</b>
          </span>
          <button
            aria-label="Decrease"
            onClick={() => dispatch(changeQty({ id: i.id, by: -1 }))}
          >
            −
          </button>
          {i.qty}
          <button
            aria-label="Increase"
            onClick={() => dispatch(changeQty({ id: i.id, by: 1 }))}
          >
            +
          </button>
          <button onClick={() => dispatch(removeFromCart(i.id))}>Remove</button>
        </div>
      ))}
      <h2>Total items: {count}</h2>
      <h2>Total price: ${total.toFixed(2)}</h2>
    </>
  );
}
