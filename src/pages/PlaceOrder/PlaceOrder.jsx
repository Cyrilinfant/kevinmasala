import React, { useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './PlaceOrder.css';
import { StoreContext } from '../../context/storeContext.jsx';
import { assets } from '../../assets/assets';
import { toast } from 'react-toastify';
import axios from 'axios';

const PlaceOrder = () => {
  const [data, setData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zipcode: "",
    country: "",
    phone: ""
  });

  const {
    getTotalCartAmount,
    token,
    food_list,
    cartItems,
    url,
    setCartItems
  } = useContext(StoreContext);

  const navigate = useNavigate();

  const cartTotal = getTotalCartAmount();
  const deliveryFee = cartTotal > 499 ? 0 : (cartTotal === 0 ? 0 : 75);
  const totalAmount = cartTotal + deliveryFee;

  const onChangeHandler = (e) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
  };

  const handleRazorpay = async (orderData) => {
    try {
      const res = await axios.post(`${url}/api/order/place`, orderData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      const razorpayKey = import.meta.env.VITE_RAZORPAY_KEY_ID;
      if (!razorpayKey) {
        toast.error("Razorpay key not found. Contact support.");
        return;
      }

      const options = {
        key: razorpayKey,
        amount: res.data.amount,
        currency: 'INR',
        name: 'Your Company Name',
        description: 'Order Payment',
        order_id: res.data.razorpayOrderId,
        handler: async (response) => {
          try {
            const verifyRes = await axios.post(`${url}/api/order/verify`, {
              orderId: res.data.orderId,
              success: "true"
            });

            if (verifyRes.data.success) {
              setCartItems({});
              navigate('/myorders');
              toast.success("Order placed successfully!");
            }
          } catch (err) {
            console.error("Verification failed:", err);
            toast.error("Payment verification failed.");
          }
        },
        prefill: {
          name: `${data.firstName} ${data.lastName}`,
          email: data.email,
          contact: data.phone
        },
        theme: { color: "#3399cc" }
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();

    } catch (err) {
      console.error("Payment error:", err);
      toast.error("Failed to place order.");
    }
  };

  const placeOrder = (e) => {
    e.preventDefault();

    if (data.phone.length !== 10 || !/^\d+$/.test(data.phone)) {
      toast.error("Please enter a valid 10-digit phone number.");
      return;
    }

    const orderItems = food_list
      .filter(item => cartItems?.[item._id] > 0)
      .map(item => ({
        ...item,
        quantity: cartItems[item._id]
      }));

    const orderData = {
      address: data,
      items: orderItems,
      amount: totalAmount
    };

    handleRazorpay(orderData);
  };

  useEffect(() => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    document.body.appendChild(script);

    if (!token) {
      toast.error("Please sign in to place an order.");
      navigate('/cart');
    } else if (cartTotal === 0) {
      navigate('/myorders');
    }

    return () => {
      document.body.removeChild(script);
    };
  }, [token, cartTotal, navigate]);

  return (
    <form onSubmit={placeOrder} className="place-order">
      <div className="place-order-left">
        <p className="title">Delivery Information</p>
        <div className="multi-field">
          <input type="text" name="firstName" placeholder="First name" value={data.firstName} onChange={onChangeHandler} required />
          <input type="text" name="lastName" placeholder="Last name" value={data.lastName} onChange={onChangeHandler} required />
        </div>
        <input type="email" name="email" placeholder="Email address" value={data.email} onChange={onChangeHandler} required />
        <input type="text" name="street" placeholder="Street" value={data.street} onChange={onChangeHandler} required />
        <div className="multi-field">
          <input type="text" name="city" placeholder="City" value={data.city} onChange={onChangeHandler} required />
          <input type="text" name="state" placeholder="State" value={data.state} onChange={onChangeHandler} required />
        </div>
        <div className="multi-field">
          <input type="text" name="zipcode" placeholder="Zip code" value={data.zipcode} onChange={onChangeHandler} required />
          <input type="text" name="country" placeholder="Country" value={data.country} onChange={onChangeHandler} required />
        </div>
        <input type="text" name="phone" placeholder="Phone" value={data.phone} onChange={onChangeHandler} required />
      </div>

      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div className="cart-total-details">
            <p>Subtotal</p><p>₹{cartTotal}</p>
          </div>
          <hr />
          <div className="cart-total-details">
            <p>Delivery & Package Fee</p><p>₹{deliveryFee}</p>
          </div>
          {cartTotal > 499 && (
            <p style={{ color: 'green', fontWeight: 'bold', marginTop: '5px' }}>
              🎉 Free delivery applied!
            </p>
          )}
          <hr />
          <div className="cart-total-details">
            <b>Total</b><b>₹{totalAmount}</b>
          </div>
        </div>

        <div className="payment">
          <h2>Payment Method</h2>
          <div className="payment-option selected">
            <img src={assets.checked} alt="Selected" />
            <p>Pay Online</p>
          </div>
        </div>

        <button className="place-order-submit" type="submit">Place Order</button>
      </div>
    </form>
  );
};

export default PlaceOrder;
