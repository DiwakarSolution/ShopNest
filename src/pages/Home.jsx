import { useSelector } from "react-redux";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import Status from "../components/Status";

export default function Home() {
  const items = useSelector((s) => s.products.items);
  const featured = [...items].sort((a, b) => b.rating - a.rating).slice(0, 4);
  return (
    <>
      <section className="hero">
        <h1>Everyday things, one cart away.</h1>
        <p>Browse beauty, furniture, groceries and more.</p>
        <Link to="/products" className="btn">
          Shop all products
        </Link>
      </section>
      <h2>Featured products</h2>
      <Status>
        <div className="grid">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </Status>
    </>
  );
}
