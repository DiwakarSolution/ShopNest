import { useState } from "react";
import { useSelector } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { selectCount } from "../store/cartSlice";

export default function Navbar() {
  const [text, setText] = useState("");
  const navigate = useNavigate();
  const count = useSelector(selectCount);
  const search = (e) => {
    e.preventDefault();
    navigate(`/products?q=${encodeURIComponent(text)}`);
  };
  return (
    <header>
      <NavLink to="/" className="logo">
        ShopNest
      </NavLink>
      <form onSubmit={search}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Search products"
          aria-label="Search products"
        />
        <button>Search</button>
      </form>
      <nav>
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/cart">Cart ({count})</NavLink>
      </nav>
    </header>
  );
}
