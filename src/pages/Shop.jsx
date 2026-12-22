// Shop page: search, filter by category and sort products

import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { products } from "../data/products.js";
import ProductCard from "../components/ProductCard.jsx";

function Shop({ addToCart }) {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("none");
  const location = useLocation();

  useEffect(() => {
    document.title = "Shop | Kaarigar";
  }, []);

  // Read search text and category from the page address
  // Example: /shop?search=khussa  or  /shop?category=Jewellery
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    setSearch(params.get("search") || "");
    setCategory(params.get("category") || "All");
  }, [location]);

  // 1. Keep only the products that match the search and category
  const list = products.filter((product) => {
    const nameMatches = product.name.toLowerCase().includes(search.trim().toLowerCase());
    const categoryMatches = category === "All" || product.category === category;
    return nameMatches && categoryMatches;
  });

  // 2. Sort by price
  if (sort === "low") {
    list.sort((a, b) => a.price - b.price);
  }
  if (sort === "high") {
    list.sort((a, b) => b.price - a.price);
  }

  // 3. Show the products on the page
  return (
    <section className="container section">
      <h1>All Products</h1>

      <div className="filters">
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(event) => setSearch(event.target.value)}
        />

        <select aria-label="Category" value={category} onChange={(event) => setCategory(event.target.value)}>
          <option value="All">All Categories</option>
          <option value="Jewellery">Jewellery</option>
          <option value="Clothing">Clothing</option>
          <option value="Footwear">Footwear</option>
          <option value="Pottery">Pottery</option>
          <option value="Home Decor">Home Decor</option>
          <option value="Beauty">Beauty</option>
        </select>

        <select aria-label="Sort" value={sort} onChange={(event) => setSort(event.target.value)}>
          <option value="none">Sort by</option>
          <option value="low">Price: Low to High</option>
          <option value="high">Price: High to Low</option>
        </select>
      </div>

      <p id="count" className="muted">{list.length} products</p>

      {list.length === 0 && <p className="empty">No products found. Try another search.</p>}

      <div className="grid">
        {list.map((product) => (
          <ProductCard key={product.id} product={product} addToCart={addToCart} />
        ))}
      </div>
    </section>
  );
}

export default Shop;
