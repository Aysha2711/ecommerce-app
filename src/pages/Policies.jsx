import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const Policies = () => {
  return (
    <>
      <Navbar />
      <div style={{padding: '50px 80px', backgroundColor: '#f8f8f8', minHeight: '80vh'}}>
        <h2 style={{fontSize: '32px', fontWeight: '600', marginBottom: '30px', color: '#333'}}>
          Policies
        </h2>
        
        {/* Return & Refund Policy */}
        <div style={{backgroundColor: 'white', padding: '30px', marginBottom: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)'}}>
          <h3 style={{color: '#2e8b57', marginBottom: '15px'}}>Return & Refund Policy</h3>
          <p style={{marginBottom: '15px', lineHeight: '1.6'}}>
            We accept returns within 7 days of delivery for unopened items in original packaging.
          </p>
          <ul style={{marginBottom: '15px', lineHeight: '1.8'}}>
            <li>Items must be in original condition</li>
            <li>Refunds processed within 5-7 business days</li>
            <li>Return shipping costs apply for non-defective items</li>
          </ul>
        </div>

        {/* Terms of Service */}
        <div style={{backgroundColor: 'white', padding: '30px', marginBottom: '20px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)'}}>
          <h3 style={{color: '#2e8b57', marginBottom: '15px'}}>Terms of Service</h3>
          <p style={{marginBottom: '15px', lineHeight: '1.6'}}>
            By using StoreMate, you agree to our terms and conditions:
          </p>
          <ul style={{marginBottom: '15px', lineHeight: '1.8'}}>
            <li>Accurate information must be provided during registration</li>
            <li>Users are responsible for account security</li>
            <li>Prohibited to use the service for illegal activities</li>
            <li>We reserve the right to suspend accounts for violations</li>
          </ul>
        </div>

        {/* Privacy Policy */}
        <div style={{backgroundColor: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)'}}>
          <h3 style={{color: '#2e8b57', marginBottom: '15px'}}>Privacy Policy</h3>
          <p style={{marginBottom: '15px', lineHeight: '1.6'}}>
            We are committed to protecting your privacy and personal information:
          </p>
          <ul style={{lineHeight: '1.8'}}>
            <li>Personal data is collected only for order processing</li>
            <li>Information is not shared with third parties</li>
            <li>Secure encryption protects your data</li>
            <li>You can request data deletion at any time</li>
          </ul>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Policies;