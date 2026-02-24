import { useSelector, useDispatch } from "react-redux";
import { removeItem, clearCart } from "../../components/store";
import "./Cart.css";

const Cart = () => {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();
  const totalPrice = items.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="cart-container">
      <h1 className="cart-title">My Cart 🛒</h1>

      {items.length === 0 ? (
        <p className="cart-empty">Your cart is empty</p>
      ) : (
        <>
          {items.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="item-info">
                <span className="item-name">{item.name}</span>
                <span className="item-price">{item.price} RS</span>
              </div>

              <button
                className="remove-btn"
                onClick={() => dispatch(removeItem(item.id))}
              >
                Remove
              </button>
            </div>
          ))}

          <div className="cart-summary">
            <h2 className="total-price">Total: {totalPrice} RS</h2>

            <button
              className="clear-btn"
              onClick={() => dispatch(clearCart())}
            >
              Clear Cart
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;