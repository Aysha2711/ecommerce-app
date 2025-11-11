import React, { useState, useEffect, useCallback } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/Order.css";
import "../styles/CartPage.css";
import { FaTimes } from "react-icons/fa";
import { getUserOrders } from "../services/services";

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);


  const fetchUserOrders = useCallback(async () => {
    const userId = localStorage.getItem('userId');
    if (!userId) {
      setLoading(false);
      return;
    }
    
    const response = await getUserOrders(userId);
    if (response.ok) {
      setOrders(response.data.orders || []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchUserOrders();
  }, [fetchUserOrders]);

  if (loading) return <div style={{padding: '50px', textAlign: 'center'}}>Loading orders...</div>;

  return (
    <>
      <Navbar />
      <div style={{padding: '50px 80px', backgroundColor: '#f8f8f8', minHeight: '80vh'}}>
        <h2 style={{fontSize: '32px', fontWeight: '600', marginBottom: '30px', color: '#333'}}>My Orders</h2>

        {orders.length === 0 ? (
          <div style={{textAlign: 'center', padding: '50px'}}>
            <p>No orders found</p>
          </div>
        ) : (
          <div style={{display: 'flex', flexDirection: 'column', gap: '30px'}}>
            {orders.map((order, index) => (
              <div key={order.id}>
                <div style={{
                  backgroundColor: '#fff',
                  borderRadius: '10px',
                  padding: '25px',
                  boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
                  border: '1px solid #e0e0e0'
                }}>
                  {/* Order Header */}
                  <div style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '20px',
                    paddingBottom: '15px',
                    borderBottom: '2px solid #f0f0f0'
                  }}>
                    <div>
                      <h3 style={{margin: '0 0 5px 0', color: '#333', fontSize: '20px'}}>Order #{order.id}</h3>
                      <p style={{margin: 0, color: '#666', fontSize: '14px'}}>Placed on {new Date(order.created_at).toLocaleDateString()}</p>
                    </div>
                    <div style={{textAlign: 'right'}}>
                      <div style={{marginBottom: '8px'}}>
                        <span className={`status-badge ${order.status.toLowerCase()}`}>
                          {order.status}
                        </span>
                      </div>
                      <p style={{margin: 0, fontSize: '18px', fontWeight: 'bold', color: '#2e8b57'}}>Rs. {order.total_amount}</p>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="cart-content">
                    <div className="cart-items">
                      {order.items.map((item) => {
                        const imageUrl = item.firstImage 
                          ? `http://localhost:5000${item.firstImage}` 
                          : '/default-image.jpg';
                        
                        return (
                          <div key={item.id} className="cart-item" style={{opacity: '0.9', backgroundColor: '#f9f9f9', marginBottom: '10px'}}>
                            <img src={imageUrl} alt={item.product_name} style={{width: '80px', height: '80px'}} />
                            <div className="item-info">
                              <h4 style={{margin: '0 0 5px 0', fontSize: '16px'}}>{item.product_name}</h4>
                              <p className="price" style={{margin: '0 0 5px 0', fontSize: '14px', color: '#2e8b57', fontWeight: 'bold'}}>Rs. {item.price}</p>
                              <p style={{fontSize: '12px', color: '#666', margin: '2px 0'}}>
                                Quantity: {item.quantity} × Rs. {item.price} = Rs. {item.quantity * item.price}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Order Summary */}
                    <div style={{
                      marginTop: '20px',
                      padding: '15px',
                      backgroundColor: '#f8f9fa',
                      borderRadius: '8px',
                      border: '1px solid #e9ecef'
                    }}>
                      <h4 style={{margin: '0 0 10px 0', color: '#333'}}>Order Summary</h4>
                      <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '5px'}}>
                        <span>Subtotal:</span>
                        <span>Rs. {order.total_amount - order.shipping_fee}</span>
                      </div>
                      <div style={{display: 'flex', justifyContent: 'space-between', marginBottom: '10px'}}>
                        <span>Shipping:</span>
                        <span>Rs. {order.shipping_fee}</span>
                      </div>
                      <div style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontWeight: 'bold',
                        fontSize: '16px',
                        paddingTop: '10px',
                        borderTop: '1px solid #dee2e6'
                      }}>
                        <span>Total:</span>
                        <span style={{color: '#2e8b57'}}>Rs. {order.total_amount}</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Horizontal separator between orders */}
                {index < orders.length - 1 && (
                  <hr style={{
                    margin: '30px 0',
                    border: 'none',
                    height: '2px',
                    backgroundColor: '#e0e0e0',
                    borderRadius: '1px'
                  }} />
                )}
              </div>
            ))}
          </div>
        )}
      </div>



      <Footer />
    </>
  );
};

export default MyOrders;