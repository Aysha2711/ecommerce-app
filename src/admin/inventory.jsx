// src/pages/ProductManagement.jsx
import React, { useState, useEffect, useCallback } from "react";
import "../styles/Inventory.css";
import { FaCog, FaSignOutAlt, FaEye, FaEdit, FaTrash } from "react-icons/fa";
import Footer from "../components/Footer";
import AdminSidebar from "../components/adminSidebar";
import AddProductForm from "../admin/AddProduct";
import { getAllProducts, deleteProduct } from "../services/services";
import { useNavigate } from "react-router-dom";

const ProductManagement = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [productToDelete, setProductToDelete] = useState(null);
  const [category, setCategory] = useState("Daily Essentials");
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);

  const navigate = useNavigate();

  const loadProducts = useCallback(async () => {
    const { ok, data } = await getAllProducts();
    if (ok && Array.isArray(data)) setProducts(data);
    else setProducts([]);
  }, []);

  // Load products
  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  useEffect(() => {
    if (category === "All") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(products.filter((p) => p.category === category));
    }
  }, [category, products]);

  const handleView = (product) => {
    navigate("/inventory-view", { state: { product } });
  };

  const handleEdit = (id) => {
    navigate(`/update-product/${id}`); // ✅ navigate to update page
  };

  const openConfirmModal = (id) => {
    setProductToDelete(id);
    setShowConfirmModal(true);
  };

  const confirmDelete = async () => {
    if (!productToDelete) return;
    const { ok, data } = await deleteProduct(productToDelete);

    if (ok) {
      alert("🗑️ Product deleted successfully!");
      setShowConfirmModal(false);
      setProductToDelete(null);
      loadProducts();
    } else {
      alert(data?.message || "Failed to delete product.");
      setShowConfirmModal(false);
    }
  };

  const cancelDelete = () => {
    setShowConfirmModal(false);
    setProductToDelete(null);
  };

  return (
    <>
      <div className="admin-page">
        <AdminSidebar activeItem="Inventory" />

        <main className="products-content">
          {/* Header */}
          <header className="admin-header">
            <div className="header-left">
              <h1 className="page-title">Inventory Management</h1>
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

          {/* Category + Add */}
          <div className="products-header">
            <div className="dropdown-container">
              <label htmlFor="category">Category:</label>
              <div className="custom-dropdown">
                <select
                  id="category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option>Daily Essentials</option>
                  <option>Snacks & Packaged</option>
                  <option>Beverages</option>
                  <option>Health & Wellness</option>
                  <option>Household & Cleaning</option>
                  <option>All</option>
                </select>
              </div>
            </div>

            <button className="add-btn" onClick={() => setIsModalOpen(true)}>
              Add New Product
            </button>
          </div>

          {/* Product Table */}
          <div className="products-table-container">
            <h3>{category === "All" ? "All Products" : `${category} Products`}</h3>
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
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((product) => (
                    <tr key={product.id}>
                      <td>{product.name}</td>
                      <td>{product.category}</td>
                      <td>Rs. {product.price}</td>
                      <td>{product.stock}</td>
                      <td>
                        <span
                          className={`status-badge ${
                            product.stock >= 30
                              ? "in-stock"
                              : product.stock > 0
                              ? "low-stock"
                              : "out-stock"
                          }`}
                        >
                          {product.stock >= 30
                            ? "In Stock"
                            : product.stock > 0
                            ? "Low Stock"
                            : "Out of Stock"}
                        </span>
                      </td>
                      <td className="actions">
                        <FaEye
                          className="action-icon view"
                          onClick={() => handleView(product)}
                        />
                        <FaEdit
                          className="action-icon edit"
                          onClick={() => handleEdit(product.id)} // ✅ edit click navigates
                        />
                        <FaTrash
                          className="action-icon delete"
                          onClick={() => openConfirmModal(product.id)}
                        />
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="no-data">
                      No products found in this category.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>

      <Footer />

      {/* Add Product Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <AddProductForm
              onClose={() => {
                setIsModalOpen(false);
                loadProducts();
              }}
            />
          </div>
        </div>
      )}

      {/* Confirm Delete Modal */}
      {showConfirmModal && (
        <div className="modal-overlay">
          <div className="confirm-modal">
            <h3>Confirm Deletion</h3>
            <p>Are you sure you want to delete this product?</p>
            <div className="confirm-actions">
              <button className="cancel-btn" onClick={cancelDelete}>
                Cancel
              </button>
              <button className="confirm-btn" onClick={confirmDelete}>
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductManagement;
