import { useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import Status from "../components/Status";

export default function Products() {
  const items = useSelector((s) => s.products.items);
  const [params, setParams] = useSearchParams();
  const q = params.get("q") || "";
  const cat = params.get("cat") || "";
  const sort = params.get("sort") || "";
  const set = (key, value) => {
    const next = new URLSearchParams(params);
    value ? next.set(key, value) : next.delete(key);
    setParams(next);
  };
  const categories = [...new Set(items.map((p) => p.category))];
  const list = items.filter(
    (p) =>
      p.title.toLowerCase().includes(q.toLowerCase()) &&
      (!cat || p.category === cat),
  );
  if (sort)
    list.sort((a, b) =>
      sort === "low" ? a.price - b.price : b.price - a.price,
    );
  return (
    <Status>
      <div className="filters">
        <input
          value={q}
          onChange={(e) => set("q", e.target.value)}
          placeholder="Filter by name"
          aria-label="Filter by name"
        />
        <select
          value={cat}
          onChange={(e) => set("cat", e.target.value)}
          aria-label="Category"
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <select
          value={sort}
          onChange={(e) => set("sort", e.target.value)}
          aria-label="Sort"
        >
          <option value="">Default order</option>
          <option value="low">Price: low to high</option>
          <option value="high">Price: high to low</option>
        </select>
      </div>
      {list.length === 0 && (
        <p>No products match. Try another name or category.</p>
      )}
      <div className="grid">
        {list.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </Status>
  );
}
