import React, { useState, useEffect, useCallback } from "react";
import "../styles/Order.css";
import { FaCog, FaSignOutAlt, FaEye, FaTimes } from "react-icons/fa";
import Footer from "../components/Footer";
import AdminSidebar from "../components/adminSidebar";
import { useNavigate } from "react-router";
import { getAllOrders, getOrderDetails } from "../services/services";

const Order = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orderItems, setOrderItems] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [lastOrderCount, setLastOrderCount] = useState(0);
  const navigate = useNavigate();

  const fetchOrders = useCallback(async () => {
    try {
      setLoading(true);
      const response = await getAllOrders();
      
      if (response.ok && response.data) {
        const ordersArray = response.data.orders || response.data || [];
        
        // Check for new orders
        if (lastOrderCount > 0 && ordersArray.length > lastOrderCount) {
          console.log('New orders detected!');
        }
        
        setOrders(ordersArray);
        setLastOrderCount(ordersArray.length);
      } else {
        console.error('Failed to fetch orders:', response);
        setOrders([]);
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  }, [lastOrderCount]);

  useEffect(() => {
    fetchOrders();
    // Auto-refresh every 30 seconds
    const interval = setInterval(fetchOrders, 30000);
    
    // Refresh when window gains focus
    const handleFocus = () => fetchOrders();
    window.addEventListener('focus', handleFocus);
    
    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', handleFocus);
    };
  }, [fetchOrders]);



  const handleViewOrder = async (orderId) => {
    console.log('Fetching order details for ID:', orderId);
    const response = await getOrderDetails(orderId);
    if (response.ok) {
      console.log('Order details:', response.data);
      setSelectedOrder(response.data.order);
      setOrderItems(response.data.items || []);
      setShowModal(true);
    } else {
      console.error('Failed to fetch order details:', response.data);
      alert('Failed to load order details');
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedOrder(null);
    setOrderItems([]);
  };



  if (loading) return <div>Loading...</div>;

  return (
    <>
    <div className="admin-page">
      {/* Sidebar */}
      <AdminSidebar activeItem="Orders" />

      {/* Main Content */}
      <main className="orders-content">
        <header className="admin-header">
                  <div className="header-left">
                    <h1 className="page-title">Order Management</h1>
                  </div>
                  <div className="header-right">
                    <button className="icon-btn">
                      <FaCog />
                    </button>
                    <button className="icon-btn" onClick={() => navigate("/")}>
                      <FaSignOutAlt />
                    </button>
                  </div>
                </header>
        <div className="orders-header">
         {/* <button className="export-btn" onClick={fetchOrders}>Refresh Orders</button>*/}
        </div>

        <div className="orders-table-container">
          <h3>Recent Orders</h3>

          <table className="orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Date</th>
                <th>Total</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {orders.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{textAlign: 'center', padding: '20px'}}>No orders found</td>
                </tr>
              ) : (
                orders.map((order) => (
                  <tr key={order.id}>
                    <td>ORD-{order.id}</td>
                    <td>{order.customer_name}</td>
                    <td>{new Date(order.created_at).toLocaleDateString()}</td>
                    <td>Rs. {order.total_amount}</td>
                    <td>
                      <span className={`status-badge ${order.status.toLowerCase()}`}>
                        {order.status}
                      </span>
                    </td>
                    <td>
                      <FaEye 
                        className="view-icon" 
                        onClick={() => handleViewOrder(order.id)}
                        style={{ cursor: 'pointer' }}
                      />
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </main>

      
    </div>
    
    {/* Order Details Modal */}
    {showModal && selectedOrder && (
      <div className="modal-overlay">
        <div className="modal-content">
          <div className="modal-header">
            <h3>Order Details - ORD-{selectedOrder.id}</h3>
            <FaTimes className="close-icon" onClick={closeModal} />
          </div>
          
          <div className="modal-body">
            <div className="order-info">
              <p><strong>Customer:</strong> {selectedOrder.customer_name}</p>
              <p><strong>Email:</strong> {selectedOrder.customer_email}</p>
              <p><strong>Date:</strong> {new Date(selectedOrder.created_at).toLocaleDateString()}</p>
              <p><strong>Status:</strong> {selectedOrder.status}</p>
              
              {selectedOrder.shipping_address && (() => {
                try {
                  const shippingAddr = JSON.parse(selectedOrder.shipping_address);
                  return (
                    <div style={{marginTop: '15px', padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '5px'}}>
                      <h4 style={{margin: '0 0 10px 0', color: '#333'}}>Shipping Address:</h4>
                      <p><strong>Name:</strong> {shippingAddr.name}</p>
                      <p><strong>Address:</strong> {shippingAddr.address}</p>
                      <p><strong>City:</strong> {shippingAddr.city}</p>
                      <p><strong>Postal Code:</strong> {shippingAddr.postalCode}</p>
                      <p><strong>Email:</strong> {shippingAddr.email}</p>
                      <p><strong>Phone:</strong> {shippingAddr.phone}</p>
                    </div>
                  );
                } catch (e) {
                  return null;
                }
              })()}
            </div>
            
            <h4>Ordered Items:</h4>
            <div className="order-items">
              {orderItems.map((item) => {
                const imageUrl = item.firstImage 
                  ? `http://localhost:5000${item.firstImage}` 
                  : '/default-image.jpg';
                return (
                  <div key={item.id} className="order-item">
                    <img src={imageUrl} alt={item.product_name} className="item-image" />
                    <div className="item-details">
                      <h5>{item.product_name}</h5>
                      <p>Quantity: {item.quantity}</p>
                      <p>Price: Rs. {item.price}</p>
                      <p>Total: Rs. {item.quantity * item.price}</p>
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div className="order-summary">
              <p><strong>Subtotal: Rs. {selectedOrder.total_amount - selectedOrder.shipping_fee}</strong></p>
              <p><strong>Shipping: Rs. {selectedOrder.shipping_fee}</strong></p>
              <p><strong>Total: Rs. {selectedOrder.total_amount}</strong></p>
            </div>
          </div>
        </div>
      </div>
    )}
    
    <Footer /></>
  );
};

export default Order;
