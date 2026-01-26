import { useDispatch, useSelector } from "react-redux";
import { removeFromCart } from "../redux/cartSlice";

const Cart = () => {
  const cart = useSelector(state => state.cart);
  const dispatch = useDispatch();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      <h3>Cart</h3>

      {cart.length === 0 && <p className="cart-empty">Cart is empty</p>}

      {cart.map(item => (
        <p key={item.id}>
          {item.name} × {item.quantity} = ₹{item.price * item.quantity}
          <button
            className="danger"
            onClick={() => dispatch(removeFromCart(item.id))}
          >
            Remove
          </button>
        </p>
      ))}

      {cart.length > 0 && <h4>Total: ₹{total}</h4>}
    </>
  );
};

export default Cart;
