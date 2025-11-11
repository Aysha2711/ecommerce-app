import React, { useState, useEffect } from "react";
import "../styles/Inventory.css";
import { FaSignOutAlt, FaCog, FaEye, FaEdit } from "react-icons/fa";
import Footer from "../components/Footer";
import AdminSidebar from "../components/adminSidebar";
import { useNavigate } from "react-router-dom";
import { getLowStockProducts } from "../services/services.js";

const LowStock = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLowStockProducts();
  }, []);

  const fetchLowStockProducts = async () => {
    try {
      const { ok, data } = await getLowStockProducts();
      if (ok) {
        setProducts(data.products);
      }
    } catch (error) {
      console.error('Failed to fetch low stock products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleView = (product) => {
    navigate("/inventory-view", { state: { product } });
  };

  const handleEdit = (id) => {
    navigate(`/update-product/${id}`);
  };

  return (
    <>
      <div className="admin-page">
        <AdminSidebar activeItem="Inventory" />
        
        <main className="products-content">
          <header className="admin-header">
            <div className="header-left">
              <h1 className="page-title">Low Stock Products</h1>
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

          <div className="products-table-container">
            <h3>Products with Low Stock (Less than 10 items)</h3>
            
            {loading ? (
              <div style={{ textAlign: 'center', padding: '20px' }}>Loading products...</div>
            ) : (
              <table className="products-table">
                <thead>
                  <tr>
                    <th>Product Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {products.length > 0 ? (
                    products.map((product) => (
                      <tr key={product.id}>
                        <td>{product.name}</td>
                        <td>{product.category}</td>
                        <td>Rs. {product.price}</td>
                        <td>{product.stock}</td>
                        <td>
                          <span
                            className={`status-badge ${
                              product.stock <= 5 ? "out-stock" : "low-stock"
                            }`}
                          >
                            {product.stock <= 5 ? "Critical" : "Low Stock"}
                          </span>
                        </td>
                        <td className="actions">
                          <FaEye
                            className="action-icon view"
                            onClick={() => handleView(product)}
                          />
                          <FaEdit
                            className="action-icon edit"
                            onClick={() => handleEdit(product.id)}
                          />
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="no-data">
                        No low stock products found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            )}
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
};

export default LowStock;