import React, { useState, useEffect, useCallback } from "react";
import { Link, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/CartPage.css";
import { FaTrashAlt } from "react-icons/fa";
import { getCartItems, updateCartItem, removeCartItem } from "../services/services";

const CartPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const navigate = useNavigate();

  const fetchCartItems = useCallback(async () => {
    const userId = localStorage.getItem('userId') || 1;
    const response = await getCartItems(userId);
    if (response.ok) {
      setCartItems(response.data.cartItems || []);
    }
  }, []);

  useEffect(() => {
    fetchCartItems();
  }, [fetchCartItems]);

  const handleQuantityChange = async (cartId, newQuantity) => {
    if (newQuantity < 1) return;
    const response = await updateCartItem(cartId, newQuantity);
    if (response.ok) {
      fetchCartItems();
    }
  };

  const handleRemoveItem = async (cartId) => {
    const response = await removeCartItem(cartId);
    if (response.ok) {
      fetchCartItems();
    }
  };

  const calculateShipping = (itemCount) => {
    if (itemCount === 1) return 200;
    if (itemCount <= 5) return 250;
    return 300;
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const shipping = totalItems > 0 ? calculateShipping(totalItems) : 0;
  const total = subtotal + shipping;

  const handleProceedToCheckout = () => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please login to proceed to checkout');
      navigate('/login');
      return;
    }
    navigate('/checkout', { state: { cartItems, subtotal, shipping, total } });
  };

  return (
    <>
      <Navbar />
      <div className="cart-container">
        <h2 className="cart-title">Shopping Cart</h2>

        <div className="cart-content">
          {/* === Cart Items === */}
          <div className="cart-items">
            {cartItems.length === 0 ? (
              <div className="empty-cart">
                <p>Your cart is empty</p>
                <Link to="/shop" className="continue-btn">Start Shopping</Link>
              </div>
            ) : (
              cartItems.map((item) => {
                const imageUrl = item.firstImage 
                  ? `http://localhost:5000${item.firstImage}` 
                  : '/default-image.jpg';
                
                return (
                  <div key={item.id} className="cart-item">
                    <img src={imageUrl} alt={item.name} />
                    <div className="item-info">
                      <h4>{item.name}</h4>
                      <p className="price">Rs. {item.price}</p>
                      <p style={{fontSize: '12px', color: '#666', margin: '2px 0'}}>
                        {item.quantity} × {item.price} = Rs. {item.quantity * item.price}
                      </p>
                    </div>
                    <div className="quantity-control">
                      <button onClick={() => handleQuantityChange(item.id, item.quantity - 1)}>-</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => handleQuantityChange(item.id, item.quantity + 1)}>+</button>
                    </div>
                    <FaTrashAlt 
                      className="delete-icon" 
                      onClick={() => handleRemoveItem(item.id)}
                    />
                  </div>
                );
              })
            )}
          </div>

          {/* === Order Summary === */}
          {cartItems.length > 0 && (
            <div className="order-summary">
              <h3>Order Summary</h3>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>Rs. {subtotal}</span>
              </div>
              <div className="summary-row">
                <span>Shipping ({totalItems} items)</span>
                <span>Rs. {shipping}</span>
              </div>
              <div className="summary-total">
                <span>Total</span>
                <span className="total-amount">Rs. {total}</span>
              </div>

              <button onClick={handleProceedToCheckout} className="checkout-btn">
                Proceed Checkout
              </button>

              <Link to="/shop" className="continue-btn">
                Continue Shopping
              </Link>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CartPage;