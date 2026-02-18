import React, { useContext, useState, useEffect, useRef } from 'react';
import './FoodItem.css';
import { assets } from '../../assets/assets';
import { StoreContext } from '../../context/storeContext';
import { useNavigate } from 'react-router-dom';

const FoodItem = ({ id, name, price, description, image }) => {
  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext);
  const [showPopup, setShowPopup] = useState(false);
  const [popupContent, setPopupContent] = useState(null);
  const popupTimerRef = useRef(null);
  const navigate = useNavigate();

  const handleAddToCart = () => {
    const newQuantity = (cartItems[id] || 0) + 1;
    addToCart(id);

    setPopupContent({ id, name, price, description, image, action: 'added', quantity: newQuantity });
    setShowPopup(true);
    resetPopupTimer();
  };

  const handleRemoveFromCart = () => {
    const newQuantity = (cartItems[id] || 0) - 1;
    if (newQuantity >= 0) {
      removeFromCart(id);
      setPopupContent({ id, name, price, description, image, action: 'removed', quantity: newQuantity });
      setShowPopup(true);
      resetPopupTimer();
    }
  };

  const resetPopupTimer = () => {
    if (popupTimerRef.current) {
      clearTimeout(popupTimerRef.current);
    }
    popupTimerRef.current = setTimeout(() => {
      setShowPopup(false);
    }, 5000);
  };

  const handleViewCart = () => {
    if (popupTimerRef.current) {
      clearTimeout(popupTimerRef.current);
    }
    setShowPopup(false);
    navigate('/cart');
  };

  useEffect(() => {
    return () => {
      if (popupTimerRef.current) {
        clearTimeout(popupTimerRef.current);
      }
    };
  }, []);

  return (
    <>
      <div className="food-item">
        <div className="food-item-img-container">
          <img className="food-item-image" src={image} alt={name} />
          {!cartItems[id] ? (
            <img
              className="add"
              onClick={handleAddToCart}
              src={assets.add_icon_white}
              alt="Add to cart"
            />
          ) : (
            <div className="food-item-counter">
              <img
                onClick={handleRemoveFromCart}
                src={assets.remove_icon_red}
                alt="Remove from cart"
              />
              <p className="item numadd">{cartItems[id]}</p>
              <img
                onClick={handleAddToCart}
                src={assets.add_icon_green}
                alt="Add more to cart"
              />
            </div>
          )}
        </div>

        <div className="food-item-info">
          <div className="food-item-name-rating">
            <p>{name}</p>
            <img src={assets.rating_starts} alt="Rating stars" />
          </div>
          <p className="food-item-desc">{description}</p>
          <p className="food-item-price">₹{price}</p>
        </div>
      </div>

      {/* Popup Render Outside */}
      {showPopup && popupContent && (
        <div className={`popup-card-fixed ${popupContent.action}`}>
          <img className="popup-image" src={popupContent.image} alt={popupContent.name} />
          <div className="popup-content">
            <p className="popup-name">{popupContent.name}</p>
            <p className="popup-quantity">Qty: {popupContent.quantity}</p>
            <p className="popup-action">
              {popupContent.action === 'added' ? '✔️ Added to Cart' : '❌ Removed from Cart'}
            </p>
            <button className="view-cart-button" onClick={handleViewCart}>
              View Cart
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default FoodItem;
