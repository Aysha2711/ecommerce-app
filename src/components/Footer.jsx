import React from "react";
import { useNavigate } from "react-router-dom";
import "./Footer.css";
import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

const Footer = () => {
  const navigate = useNavigate();

  return (
    <footer className="footer">
      {/* Columns Section */}
      <div className="footer-container">
        <div className="footer-column">
          <h4>Quick Links</h4>
          <ul>
            <li onClick={() => navigate("/")} style={{cursor: 'pointer'}}>Home</li>
            <li onClick={() => navigate("/shop")} style={{cursor: 'pointer'}}>Shop</li>
            <li onClick={() => navigate("/my-orders")} style={{cursor: 'pointer'}}>My Orders</li>
            <li onClick={() => navigate("/contact")} style={{cursor: 'pointer'}}>Contact Us</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Customer Support</h4>
          <ul>
            <li onClick={() => navigate("/faq")} style={{cursor: 'pointer'}}>FAQs</li>
            <li onClick={() => navigate("/shipping-info")} style={{cursor: 'pointer'}}>Shipping Information</li>
            <li onClick={() => navigate("/policies")} style={{cursor: 'pointer'}}>Return & Refund Policy</li>
            <li onClick={() => navigate("/policies")} style={{cursor: 'pointer'}}>Terms of Service</li>
            <li onClick={() => navigate("/policies")} style={{cursor: 'pointer'}}>Privacy Policy</li>
          </ul>
        </div>

        <div className="footer-column">
          <h4>Contact Information</h4>
          <ul>
            <li>Email: support@storemate.com</li>
            <li>Phone: +1-800-555-6789</li>
            <li>
              Address: StoreMate Headquarters, <br />
              123 Main Street, Beverly Hills, CA.
            </li>
          </ul>

          <div className="social-icons">
            <FaFacebookF />
            <FaInstagram />
            <FaTwitter />
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="footer-bottom">
        <div className="payment-icons">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png"
            alt="Visa"
          />
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png"
            alt="MasterCard"
          />
        </div>
        <p>© 2025 StoreMate. All Rights Reserved</p>
      </div>
    </footer>
  );
};

export default Footer;
