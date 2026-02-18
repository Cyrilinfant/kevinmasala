import React, { useContext } from 'react';
import './Cart.css';
import { StoreContext } from '../../context/storeContext';
import { useNavigate } from 'react-router-dom';

const Cart = () => {
  const { cartItems, food_list, removeFromCart, getTotalCartAmount } = useContext(StoreContext);
  const navigate = useNavigate();

  const subtotal = getTotalCartAmount();
  const deliveryCharge = subtotal === 0 ? 0 : 75;
  const total = subtotal + deliveryCharge;

  return (
    <div className="cart">
      <div className="cart-items">
        <div className="cart-items-title">
          <p>Items</p>
          <p>Title</p>
          <p>Price</p>
          <p>Quantity</p>
          <p>Total</p>
          <p>Remove</p>
        </div>
      </div>

      <br />
      <hr />

      {food_list.map((item) => {
        const quantity = cartItems?.[item._id] || 0;
        if (quantity > 0) {
          return (
            <div key={item._id}>
              <div className="cart-items-title cart-items-item">
                <img src={item.image} alt={item.name} />
                <p>{item.name}</p>
                <p>₹{item.price}</p>
                <p>{quantity}</p>
                <p>₹{item.price * quantity}</p>
                <p onClick={() => removeFromCart(item._id)} className="cross">x</p>
              </div>
              <hr />
            </div>
          );
        }
        return null;
      })}

      <div className="cart-bottom">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>₹{subtotal}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delivery & Package Fee</p>
              <p>₹{deliveryCharge}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>₹{total}</b>
            </div>
          </div>
          <button
            onClick={() => navigate('/order')}
            disabled={subtotal === 0}
            className={subtotal === 0 ? "disabled-button" : ""}
          >
            PROCEED TO CHECKOUT
          </button>
        </div>

        <div className="allot-message">
          <p>If you don't have an account, please sign in and PROCEED TO CHECKOUT.</p>
        </div>
      </div>
    </div>
  );
};

export default Cart;
