import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const ShippingInfo = () => {
  return (
    <>
      <Navbar />
      <div style={{padding: '50px 80px', backgroundColor: '#f8f8f8', minHeight: '80vh'}}>
        <h2 style={{fontSize: '32px', fontWeight: '600', marginBottom: '30px', color: '#333'}}>
          Shipping Information
        </h2>
        <div style={{maxWidth: '800px', backgroundColor: 'white', padding: '30px', borderRadius: '8px', boxShadow: '0 2px 5px rgba(0,0,0,0.1)'}}>
          
          <h3 style={{color: '#2e8b57', marginBottom: '15px'}}>Delivery Areas</h3>
          <p style={{marginBottom: '20px', lineHeight: '1.6'}}>We deliver to all major cities and surrounding areas within the country.</p>
          
          <h3 style={{color: '#2e8b57', marginBottom: '15px'}}>Shipping Rates</h3>
          <ul style={{marginBottom: '20px', lineHeight: '1.8'}}>
            <li>1 item: Rs. 200</li>
            <li>2-5 items: Rs. 250</li>
            <li>5+ items: Rs. 300</li>
            <li>Free shipping on orders above Rs. 2500</li>
          </ul>
          
          <h3 style={{color: '#2e8b57', marginBottom: '15px'}}>Delivery Time</h3>
          <p style={{marginBottom: '20px', lineHeight: '1.6'}}>Standard delivery takes 2-3 business days. Express delivery available for urgent orders.</p>
          
          <h3 style={{color: '#2e8b57', marginBottom: '15px'}}>Order Tracking</h3>
          <p style={{lineHeight: '1.6'}}>You can track your order status in the "My Orders" section after placing an order.</p>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ShippingInfo;