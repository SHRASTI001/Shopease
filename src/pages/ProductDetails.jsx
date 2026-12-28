
import { useParams, Link } from "react-router-dom";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import "./ProductDetails.css";

function ProductDetails() {

  const { id } = useParams();

  const { addToCart } = useCart();

  const product = products.find(
    item => item.id === Number(id)
  );

  if (!product) {
    return <h2 className="product-not-found">Product Not Found!</h2>;
  }

  return (
    <div className="details">

      <div className="details-image">
        {product.image}
      </div>

      <div>

        <h1>{product.name}</h1>

        <h3>₹{product.price}</h3>

        <p>Category: {product.category}</p>

        <p>⭐ {product.rating} Rating</p>

        <p>
          This is a high-quality product
          available at ShopEase.
        </p>

        <button
          className="shop-btn"
          onClick={() => addToCart(product)}
        >
          Add to Cart
        </button>

        <br /><br />

        <Link to="/products">
          ← Back to Products
        </Link>

      </div>

    </div>
  );
}

export default ProductDetails;
