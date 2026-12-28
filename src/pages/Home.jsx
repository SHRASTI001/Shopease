import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div>
      <section className="hero">
        <div className="hero-content">
          <h1>
            Discover
            <span>Favourite Products</span>
          </h1>

          <p>
            Shop the latest trends and enjoy amazing
            product at the great price
          </p>

          <Link to="/products" className="shop-btn">
            Shop Now
          </Link>
        </div>
      </section>

      <section className="features">
        <div>Free Delivery</div>
        <div>Secure Shopping</div>
        <div>Quality Products</div>
      </section>
    </div>
  );
}

export default Home;