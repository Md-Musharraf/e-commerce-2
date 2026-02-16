import { FiTrash2, FiMinus, FiPlus, FiArrowLeft } from "react-icons/fi";
import { Link } from "react-router-dom";
import "./cart.css";
import { useDispatch, useSelector } from "react-redux";
import { increaseQuantity, removeItem, decreaseQuantity } from "../../redux/features/cartSlice";

const Cart = () => {
  const dispatch = useDispatch();
  const { value, isLoading } = useSelector((state) => state.cart);

  const cartItems = value;

  const removeCartProductHandler = (_id) => {
    dispatch(removeItem(_id));
  };

  if (isLoading) {
    return (
      <div className="cart-wrapper">
        <div className="cart-container">
          <h1>Loading...</h1>
        </div>
      </div>
    );
  }

  const itemPrice = cartItems.reduce((acc, item) => {
    return acc + (item.product?.price || 0);
  }, 0);

  return (
    <div className="cart-wrapper">
      <div className="cart-container">
        <div className="cart-main">
          <div className="cart-header">
            <h2>Shopping Cart</h2>
            <span className="item-count">{cartItems.length} Items</span>
          </div>

          {cartItems.map((item) => (
            <div
              key={item._id}
              className="cart-item-card"
            >
              <div className="item-img">
                <img
                  src={item.product?.image}
                  alt={item.product?.title}
                />
              </div>

              <div className="item-details">
                <h3 className="item-title">{item.product?.title}</h3>
                <p className="item-category">Jewelery</p>
                <button
                  onClick={() => removeCartProductHandler(item._id)}
                  className="remove-btn"
                >
                  <FiTrash2 /> Remove
                </button>
              </div>

              <div className="quantity-controls">
                <button
                  onClick={() => dispatch(decreaseQuantity(item._id))}
                  disabled={item.quantity === 1}
                  style={{
                    opacity: item.quantity === 1 ? 0.5 : 1,
                    cursor: item.quantity === 1 ? "not-allowed" : "pointer",
                  }}
                >
                  <FiMinus />
                </button>
                <span>{item.quantity}</span>
                <button onClick={() => dispatch(increaseQuantity(item._id))}>
                  <FiPlus />
                </button>
              </div>

              <div className="item-price">${(item.product?.price || 0).toFixed(2)}</div>
            </div>
          ))}

          <Link
            to="/"
            className="back-link"
          >
            <FiArrowLeft /> Continue Shopping
          </Link>
        </div>

        {/* Price Summary Sidebar */}
        <aside className="cart-summary">
          <h3>Order Summary</h3>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${itemPrice}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span className="free">Free</span>
          </div>
          <div className="summary-row">
            <span>Tax</span>
            <span>$0.00</span>
          </div>
          <hr />
          <div className="summary-row total">
            <span>Total</span>
            <span>${itemPrice}</span>
          </div>
          <button className="checkout-btn">Proceed to Checkout</button>
        </aside>
      </div>
    </div>
  );
};

export default Cart;
