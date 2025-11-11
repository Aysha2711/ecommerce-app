import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/payment.css";
import visa from "../assets/visacard.png";
import mastercard from "../assets/mastercard.png";
import { createOrder, markCartAsOrdered, clearCart } from "../services/services";

const PaymentPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartItems = [], subtotal = 0, shipping = 0, total = 0, shippingAddress = {} } = location.state || {};
  const [paymentMethod, setPaymentMethod] = useState("");

  const handleProceedPayment = async () => {
    if (!paymentMethod) {
      alert("Please select a payment method");
      return;
    }

    const userId = localStorage.getItem('userId') || 1;
    const orderData = {
      userId,
      cartItems,
      totalAmount: total,
      shippingFee: shipping,
      shippingAddress: {
        name: `${shippingAddress.firstName} ${shippingAddress.lastName}`,
        address: shippingAddress.address,
        city: shippingAddress.city,
        postalCode: shippingAddress.postalCode,
        email: shippingAddress.email,
        phone: shippingAddress.phone
      }
    };

    console.log('Creating order with data:', orderData);
    const response = await createOrder(orderData);
    console.log('Order creation response:', response);
    
    if (response.ok) {
      console.log('Order created successfully, marking cart as ordered');
      await markCartAsOrdered(userId);
      alert("Payment Successful! 🎉");
      // Clear the cart after successful payment
      await clearCart(userId);
      navigate("/");
    } else {
      console.error('Order creation failed:', response.data);
      alert("Payment failed. Please try again.");
    }
  };

  return (
    <>
      <Navbar />
      <div className="payment-container">
        <h2 className="payment-title">Payment</h2>
        <div className="payment-content">
          {/* === Payment Methods === */}
          <div className="payment-methods">
            {/* Credit/Debit Card */}
            <div
              className={`payment-option ${
                paymentMethod === "card" ? "active" : ""
              }`}
              onClick={() => setPaymentMethod("card")}
            >
              <div className="option-header">
                <input
                  type="radio"
                  checked={paymentMethod === "card"}
                  onChange={() => setPaymentMethod("card")}
                />
                <span>Credit / Debit Card</span>
                <img src={visa} alt="Visa" className="card-logo" />
                <img src={mastercard} alt="Mastercard" className="card-logo" />
              </div>

              {paymentMethod === "card" && (
                <div className="card-form">
                  <div className="input-group">
                    <label>Card Number</label>
                    <input type="text" placeholder="Enter your card number" />
                  </div>
                  <div className="input-group">
                    <label>Name on Card</label>
                    <input type="text" placeholder="Enter name as on card" />
                  </div>
                  <div className="card-details">
                    <div className="input-group">
                      <label>Expiry (MM/YY)</label>
                      <input type="text" placeholder="MM/YY" />
                    </div>
                    <div className="input-group">
                      <label>CVV</label>
                      <input type="password" placeholder="***" />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Cash On Delivery */}
            <div
              className={`payment-option ${
                paymentMethod === "cod" ? "active" : ""
              }`}
              onClick={() => setPaymentMethod("cod")}
            >
              <div className="option-header">
                <input
                  type="radio"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                />
                <span>Cash On Delivery</span>
              </div>
            </div>
          </div>

          {/* === Order Summary === */}
          <div className="order-summary">
            <h3>Order Summary</h3>
            <div className="summary-row">
              <span>Subtotal</span>
              <span>Rs. {subtotal}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>Rs. {shipping}</span>
            </div>
            <div className="summary-total">
              <span>Total</span>
              <span className="total-amount">Rs. {total}</span>
            </div>

            <button 
              className="proceed-btn" 
              onClick={handleProceedPayment}
              disabled={!paymentMethod}
            >
              Proceed Payment
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default PaymentPage;
