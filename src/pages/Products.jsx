import { useState } from "react";
import { products } from "../data/products";
import ProductCard from "../components/ProductCard";
import { useCart } from "../context/CartContext";
import "./Products.css";

function Products() {

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const { addToCart } = useCart();

  const filteredProducts = products.filter(product => {

    const matchName = product.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchCategory =
      category === "All" ||
      product.category === category;

    return matchName && matchCategory;

  });

  return (
    <div className="products-page">

      <h1>Our Products</h1>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-box"
      />

      <div className="categories">

        {["All", "Electronics", "Fashion",
          "Accessories", "Home"].map(cat => (

          <button
            key={cat}
            className={category === cat ? "selected" : ""}
            onClick={() => setCategory(cat)}
          >
            {cat}
          </button>

        ))}

      </div>

      <div className="product-grid">

        {filteredProducts.length > 0 ? (

          filteredProducts.map(product => (

            <ProductCard
              key={product.id}
              product={product}
              addToCart={addToCart}
            />

          ))

        ) : (

          <h2>No products found!</h2>

        )}

      </div>

    </div>
  );
}

export default Products;