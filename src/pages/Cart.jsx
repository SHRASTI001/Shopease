import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import "./Cart.css";

function Cart() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    totalPrice
  } = useCart();

  return (
    <div className="cart-page">
      <h1>My Shopping Cart</h1>

      {cart.length === 0 ? (
        <div className="cart-empty">
          <h2>Your Cart is empty</h2>
          <Link to="/products">Start Shopping</Link>
        </div>
      ) : (
        <>
          {cart.map(item => (
            <div className="cart-item" key={item.id}>
              <h2>{item.image}</h2>
              <h3>{item.name}</h3>
              <p>₹{item.price}</p>

              <div className="quantity">
                <button
                  type="button"
                  onClick={() => updateQuantity(item.id, -1)}
                  aria-label={`Decrease ${item.name} quantity`}
                >
                  -
                </button>

                <span>{item.quantity}</span>

                <button
                  type="button"
                  onClick={() => updateQuantity(item.id, 1)}
                  aria-label={`Increase ${item.name} quantity`}
                >
                  +
                </button>
              </div>

              <button
                type="button"
                className="remove-btn"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </button>
            </div>
          ))}

          <h2 className="cart-total">Total Amount: ₹{totalPrice}</h2>

          <button
            type="button"
            className="shop-btn"
            onClick={() => alert("Order placed successfully")}
          >
            Place Order
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;