import { Link } from 'react-router-dom';

function ProductCard({ product, addToCart }) {
  return (
    <div className="product-card">
      <div className="product-image">
        {product.image}
      </div>

      <p className="category">
        {product.category}
      </p>

      <h3>{product.name}</h3>

      <p className="rating">★ {product.rating}</p>

      <p className="price">₹{product.price}</p>

      <div className="card-buttons">
        <Link to={`/products/${product.id}`}>
          Details
        </Link>

        <button onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default ProductCard;