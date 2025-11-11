import React, { useState, useEffect } from "react";
import "../styles/AdminDashboard.css";
import { FaCog, FaSignOutAlt, FaBox, FaTimes, FaEye, FaEdit, FaTrash } from "react-icons/fa";
import Footer from "../components/Footer";
import AdminSidebar from "../components/adminSidebar";
import { useNavigate } from "react-router";
import { getDashboardStats, getAllOrders, getAllUsers, getLowStockProducts, deleteProduct } from "../services/services.js";

const chartData = [
  { month: "Jan", pct: 55 },
  { month: "Feb", pct: 68 },
  { month: "Mar", pct: 60 },
  { month: "Apr", pct: 72 },
  { month: "May", pct: 85 },
  { month: "Jun", pct: 78 },
];


const AdminDashboard = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState([
    { id: 1, label: "Total Sales", value: "Rs. 0" },
    { id: 2, label: "Pending Orders", value: "0" },
    { id: 3, label: "Total Customers", value: "0" },
    { id: 4, label: "Low Stock Items", value: "0" },
  ]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('');
  const [modalData, setModalData] = useState([]);
  const [modalLoading, setModalLoading] = useState(false);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const { ok, data } = await getDashboardStats();
      if (ok) {
        setStats([
          { id: 1, label: "Total Sales", value: `Rs. ${data.totalSales.toLocaleString()}`, type: null },
          { id: 2, label: "Pending Orders", value: data.pendingOrders.toString(), type: "orders" },
          { id: 3, label: "Total Customers", value: data.totalUsers.toString(), type: "users" },
          { id: 4, label: "Low Stock Items", value: data.lowStockItems.toString(), type: "lowstock" },
        ]);
      }
    } catch (error) {
      console.error('Failed to fetch dashboard stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCardClick = async (type) => {
    if (!type) return;
    
    setModalLoading(true);
    setModalType(type);
    setShowModal(true);
    
    try {
      let response;
      if (type === 'orders') {
        response = await getAllOrders();
        setModalData(response.ok ? response.data.orders || [] : []);
      } else if (type === 'users') {
        response = await getAllUsers();
        setModalData(response.ok ? response.data.users || [] : []);
      } else if (type === 'lowstock') {
        response = await getLowStockProducts();
        setModalData(response.ok ? response.data.products || [] : []);
      }
    } catch (error) {
      console.error('Failed to fetch modal data:', error);
      setModalData([]);
    } finally {
      setModalLoading(false);
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setModalType('');
    setModalData([]);
    navigate('/dashboard');
  };

  const handleView = (item) => {
    if (modalType === 'lowstock') {
      closeModal();
      navigate("/inventory-view", { state: { product: item, fromDashboard: true } });
    }
  };

  const handleEdit = (id) => {
    if (modalType === 'lowstock') {
      closeModal();
      navigate(`/update-product/${id}`, { state: { fromDashboard: true } });
    }
  };

  const handleDelete = async (id) => {
    if (modalType === 'lowstock' && window.confirm('Are you sure you want to delete this product?')) {
      const { ok } = await deleteProduct(id);
      if (ok) {
        setModalData(modalData.filter(item => item.id !== id));
        fetchDashboardStats(); // Refresh stats
        // Refresh modal data
        const response = await getLowStockProducts();
        if (response.ok) {
          setModalData(response.data.products || []);
        }
      }
    }
  };


  return (
    <>
      <div className="admin-page">
        {/* Sidebar */}
        <AdminSidebar activeItem="Dashboard" />

        {/* Main content */}
        <main className="dashboard-content">
          <header className="admin-header">
            <div className="header-left">
              <h1 className="page-title">Dashboard</h1>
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

          

         

          {/* Top Stat Cards */}
          <section className="top-stats">
            {loading ? (
              <div style={{ textAlign: 'center', padding: '20px' }}>Loading statistics...</div>
            ) : (
              stats.map((s) => (
                <div 
                  key={s.id} 
                  className={`stat-card ${s.type ? 'clickable' : ''}`}
                  onClick={() => handleCardClick(s.type)}
                >
                  <div className="stat-left">
                    <div className="stat-title">{s.label}</div>
                    <div className="stat-value">{s.value}</div>
                  </div>
                  <div className="stat-icon-block">
                    <FaBox className="stat-small-icon" />
                  </div>
                </div>
              ))
            )}
          </section>

          {/* Chart Section */}
          <section className="chart-area">
            <div className="chart-card">
              <h2>Monthly Sales Trend</h2>
              <p className="chart-sub">Revenue over the last 6 months</p>

              <div className="chart-list">
                {chartData.map((row) => (
                  <div key={row.month} className="chart-row">
                    <div className="month-label">{row.month}</div>
                    <div className="bar-wrap">
                      <div className="bar-bg">
                        <div
                          className="bar-fill"
                          style={{ width: `${row.pct}%` }}
                        ></div>
                      </div>
                    </div>
                    <div className="currency-label">Rs.</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content" style={{ maxWidth: '90%', width: '1000px', maxHeight: '80vh', overflow: 'auto' }}>
            <div className="modal-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px', borderBottom: '1px solid #eee' }}>
              <h3 style={{ margin: 0 }}>
                {modalType === 'orders' && 'Pending Orders'}
                {modalType === 'users' && 'Total Customers'}
                {modalType === 'lowstock' && 'Low Stock Products'}
              </h3>
              <FaTimes onClick={closeModal} style={{ cursor: 'pointer', fontSize: '20px' }} />
            </div>
            
            <div className="modal-body" style={{ padding: '20px' }}>
              {modalLoading ? (
                <div style={{ textAlign: 'center', padding: '20px' }}>Loading...</div>
              ) : (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                    <thead>
                      <tr style={{ borderBottom: '2px solid #e0e0e0' }}>
                        {modalType === 'orders' && (
                          <>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Order ID</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Customer</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Date</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Total</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
                          </>
                        )}
                        {modalType === 'users' && (
                          <>
                            <th style={{ padding: '12px', textAlign: 'left' }}>User ID</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Name</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Email</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Sign In Date</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Last Access</th>
                          </>
                        )}
                        {modalType === 'lowstock' && (
                          <>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Product Name</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Category</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Price</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Stock</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
                            <th style={{ padding: '12px', textAlign: 'left' }}>Action</th>
                          </>
                        )}
                      </tr>
                    </thead>
                    <tbody>
                      {modalData.length === 0 ? (
                        <tr>
                          <td colSpan={modalType === 'lowstock' ? '6' : '5'} style={{ textAlign: 'center', padding: '20px' }}>
                            No data found
                          </td>
                        </tr>
                      ) : (
                        modalData.map((item) => (
                          <tr key={item.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                            {modalType === 'orders' && (
                              <>
                                <td style={{ padding: '12px' }}>ORD-{item.id}</td>
                                <td style={{ padding: '12px' }}>{item.customer_name}</td>
                                <td style={{ padding: '12px' }}>{new Date(item.created_at).toLocaleDateString()}</td>
                                <td style={{ padding: '12px' }}>Rs. {item.total_amount}</td>
                                <td style={{ padding: '12px' }}>
                                  <span style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '12px', backgroundColor: '#e8f5e8', color: '#2e7d32' }}>
                                    {item.status || 'Pending'}
                                  </span>
                                </td>
                              </>
                            )}
                            {modalType === 'users' && (
                              <>
                                <td style={{ padding: '12px' }}>USR-{item.id}</td>
                                <td style={{ padding: '12px' }}>{item.full_name}</td>
                                <td style={{ padding: '12px' }}>{item.email}</td>
                                <td style={{ padding: '12px' }}>{new Date(item.created_at).toLocaleDateString()}</td>
                                <td style={{ padding: '12px' }}>{item.last_access ? new Date(item.last_access).toLocaleString() : 'Never'}</td>
                              </>
                            )}
                            {modalType === 'lowstock' && (
                              <>
                                <td style={{ padding: '12px' }}>{item.name}</td>
                                <td style={{ padding: '12px' }}>{item.category}</td>
                                <td style={{ padding: '12px' }}>Rs. {item.price}</td>
                                <td style={{ padding: '12px' }}>{item.stock}</td>
                                <td style={{ padding: '12px' }}>
                                  <span style={{
                                    padding: '4px 8px',
                                    borderRadius: '4px',
                                    fontSize: '12px',
                                    backgroundColor: item.stock === 0 ? '#ffebee' : item.stock <= 10 ? '#ffebee' : '#fff3e0',
                                    color: item.stock === 0 ? '#c62828' : item.stock <= 10 ? '#c62828' : '#ef6c00'
                                  }}>
                                    {item.stock === 0 ? 'Out of Stock' : item.stock <= 10 ? 'Critical' : 'Low Stock'}
                                  </span>
                                </td>
                                <td style={{ padding: '12px' }}>
                                  <div style={{ display: 'flex', gap: '10px' }}>
                                    <FaEye
                                      style={{ cursor: 'pointer', color: '#4a2f1c' }}
                                      onClick={() => handleView(item)}
                                    />
                                    <FaEdit
                                      style={{ cursor: 'pointer', color: '#a46b2f' }}
                                      onClick={() => handleEdit(item.id)}
                                    />
                                    <FaTrash
                                      style={{ cursor: 'pointer', color: '#7a1818' }}
                                      onClick={() => handleDelete(item.id)}
                                    />
                                  </div>
                                </td>
                              </>
                            )}
                          </tr>
                        ))
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default AdminDashboard;
