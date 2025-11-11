import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/CheckoutPage.css";
import { getCartItems } from "../services/services";

const CheckoutPage = () => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    postalCode: '',
    email: '',
    phone: ''
  });
  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please login to access checkout');
      navigate('/login');
      return;
    }
    fetchCartItems();
  }, [navigate]);

  const fetchCartItems = async () => {
    const userId = localStorage.getItem('userId') || 1;
    const response = await getCartItems(userId);
    if (response.ok) {
      setCartItems(response.data.cartItems || []);
    }
    setLoading(false);
  };

  const calculateShipping = (itemCount) => {
    if (itemCount === 1) return 200;
    if (itemCount <= 5) return 250;
    return 300;
  };

  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const shipping = calculateShipping(totalItems);
  const total = subtotal + shipping;

  const validateForm = () => {
    const { firstName, lastName, address, city, postalCode, email, phone } = formData;
    return firstName && lastName && address && city && postalCode && email && phone;
  };

  const handleProceedToPay = () => {
    if (!validateForm()) {
      alert('Please fill in all required fields before proceeding.');
      return;
    }
    navigate('/payment', { state: { cartItems, subtotal, shipping, total, shippingAddress: formData } });
  };

  if (loading) return <div>Loading...</div>;
  return (
    <>
      <Navbar />
      <div className="checkout-unique-container">
        <h2 className="checkout-unique-title">Checkout</h2>

        <div className="checkout-unique-content">
          {/* Left Section - Address */}
          <div className="checkout-unique-address-section">
            <h3>Shipping Address</h3>

            <div className="checkout-unique-form-group-row">
              <div className="checkout-unique-form-group">
                <label>First Name *</label>
                <input 
                  type="text" 
                  placeholder="Enter first name" 
                  value={formData.firstName}
                  onChange={(e) => setFormData({...formData, firstName: e.target.value})}
                  required
                />
              </div>
              <div className="checkout-unique-form-group">
                <label>Last Name *</label>
                <input 
                  type="text" 
                  placeholder="Enter last name" 
                  value={formData.lastName}
                  onChange={(e) => setFormData({...formData, lastName: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className="checkout-unique-form-group">
              <label>Address *</label>
              <input 
                type="text" 
                placeholder="Enter your address" 
                value={formData.address}
                onChange={(e) => setFormData({...formData, address: e.target.value})}
                required
              />
            </div>

            <div className="checkout-unique-form-group-row">
              <div className="checkout-unique-form-group">
                <label>City *</label>
                <input 
                  type="text" 
                  placeholder="City" 
                  value={formData.city}
                  onChange={(e) => setFormData({...formData, city: e.target.value})}
                  required
                />
              </div>
              <div className="checkout-unique-form-group">
                <label>Postal Code *</label>
                <input 
                  type="text" 
                  placeholder="Postal Code" 
                  value={formData.postalCode}
                  onChange={(e) => setFormData({...formData, postalCode: e.target.value})}
                  required
                />
              </div>
            </div>

            <div className="checkout-unique-form-group-row">
              <div className="checkout-unique-form-group">
                <label>Email *</label>
                <input 
                  type="email" 
                  placeholder="example@email.com" 
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  required
                />
              </div>
              <div className="checkout-unique-form-group">
                <label>Phone *</label>
                <input 
                  type="text" 
                  placeholder="+94 77 123 4567" 
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  required
                />
              </div>
            </div>
          </div>

          {/* Right Section - Summary */}
          <div className="checkout-unique-summary-section">
            <h3>Order Summary</h3>
            
            {/* Cart Items */}
            <div className="checkout-items-list">
              {cartItems.map((item) => {
                const imageUrl = item.firstImage 
                  ? `http://localhost:5000${item.firstImage}` 
                  : '/default-image.jpg';
                return (
                  <div key={item.id} className="checkout-item">
                    <img src={imageUrl} alt={item.name} className="checkout-item-img" />
                    <div className="checkout-item-info">
                      <h4>{item.name}</h4>
                      <p>Qty: {item.quantity} × Rs. {item.price}</p>
                    </div>
                    <span className="checkout-item-total">Rs. {item.price * item.quantity}</span>
                  </div>
                );
              })}
            </div>
            
            <div className="checkout-unique-summary-item">
              <span>Item Subtotal</span>
              <span>Rs. {subtotal}</span>
            </div>
            <div className="checkout-unique-summary-item">
              <span>Shipping Fee ({totalItems} items)</span>
              <span>Rs. {shipping}</span>
            </div>
            <div className="checkout-unique-summary-total">
              <span>Total</span>
              <span className="checkout-unique-total-amount">Rs. {total}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button 
                className="checkout-unique-payment-btn"
                onClick={handleProceedToPay}
              >
                Proceed to Pay
              </button>
              <button 
                className="checkout-cancel-btn"
                onClick={() => navigate('/cart')}
                style={{
                  backgroundColor: '#ccc',
                  color: '#333',
                  border: 'none',
                  padding: '12px 20px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '16px',
                  fontWeight: '500',
                  transition: 'background-color 0.3s'
                }}
                onMouseOver={(e) => e.target.style.backgroundColor = '#bbb'}
                onMouseOut={(e) => e.target.style.backgroundColor = '#ccc'}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default CheckoutPage;
