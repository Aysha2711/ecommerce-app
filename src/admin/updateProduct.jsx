import React, { useState, useEffect } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { getProductById, updateProduct } from "../services/services";
import "../styles/updateProduct.css";
import { FaPlus, FaTimes, FaChevronDown } from "react-icons/fa";

const UpdateProduct = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [product, setProduct] = useState({
    name: "",
    category: "",
    price: "",
    stock: "",
    description: "",
    images: [],
  });

  const [imagePreview, setImagePreview] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);

  const categories = [
    "Daily Essentials",
    "Snacks & Packaged",
    "Beverages",
    "Health & Wellness",
    "Household & Cleaning",
    "Others",
  ];

  useEffect(() => {
    const loadProduct = async () => {
      try {
        const { ok, data } = await getProductById(id);
        if (ok && data) {
          setProduct({
            name: data.name,
            category: data.category,
            price: data.price,
            stock: data.stock,
            description: data.description,
            images: data.images || [],
          });

          const formattedImages = (data.images || []).map((img) =>
            img.startsWith("http")
              ? img
              : `${process.env.REACT_APP_API_URL || "http://localhost:5000"}${img}`
          );

          setImagePreview(formattedImages);
        } else {
          setMessage("Failed to load product details.");
        }
      } catch (error) {
        console.error("Error loading product:", error);
        setMessage("Error loading product data.");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadProduct();
    }
  }, [id]);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);
    setNewImages(files);
    const previews = files.map((file) => URL.createObjectURL(file));
    setImagePreview((prev) => [...prev, ...previews]);
  };

  const handleRemoveImage = (index) => {
    setImagePreview((prev) => prev.filter((_, i) => i !== index));
  };

  const handleCategorySelect = (cat) => {
    setProduct({ ...product, category: cat });
    setShowDropdown(false);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setMessage("");

    const formData = new FormData();
    formData.append("name", product.name);
    formData.append("category", product.category);
    formData.append("price", product.price);
    formData.append("stock", product.stock);
    formData.append("description", product.description);

    newImages.forEach((img) => formData.append("images", img));

    const { ok, data } = await updateProduct(id, formData);
    if (ok) {
      setMessage("✅ Product updated successfully!");
      const destination = location.state?.fromDashboard ? "/dashboard" : "/inventory";
      setTimeout(() => navigate(destination), 1500);
    } else {
      setMessage(data?.message || "Failed to update product.");
    }
  };

  if (loading) return <div className="update-loading">Loading product...</div>;

  return (
    <div className="update-form-wrapper">
      <button
        className="update-close-btn"
        onClick={() => {
          const destination = location.state?.fromDashboard ? "/dashboard" : "/inventory";
          navigate(destination);
        }}
        title="Close"
      >
        <FaTimes />
      </button>

      <h2 className="update-form-title">Update Product</h2>

      <form onSubmit={handleUpdate} className="update-form">
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={product.name}
          onChange={handleChange}
          required
        />

        {/* Dropdown */}
        <div className="update-dropdown-wrapper">
          <div
            className="update-dropdown-toggle"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            {product.category || "Select a Category"}
            <FaChevronDown className="update-dropdown-icon" />
          </div>
          {showDropdown && (
            <ul className="update-dropdown-list">
              {categories.map((cat, index) => (
                <li
                  key={index}
                  onClick={() => handleCategorySelect(cat)}
                  className="update-dropdown-item"
                >
                  {cat}
                </li>
              ))}
            </ul>
          )}
        </div>

        <input
          type="number"
          name="price"
          placeholder="Price (Rs)"
          value={product.price}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="stock"
          placeholder="Stock"
          value={product.stock}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Product Description"
          value={product.description}
          onChange={handleChange}
          required
        />

        <label className="update-image-label">Product Images</label>

        <div className="update-images">
          {imagePreview.map((img, idx) => (
            <div key={idx} className="update-image-upload">
              <img src={img} alt="Preview" />
              <button
                type="button"
                className="update-remove-image"
                onClick={() => handleRemoveImage(idx)}
              >
                <FaTimes />
              </button>
            </div>
          ))}

          <label className="update-image-upload">
            <div className="update-placeholder">
              <FaPlus className="update-placeholder-icon" />
              <span className="update-placeholder-text">Add Image</span>
            </div>
            <input
              type="file"
              multiple
              hidden
              accept="image/*"
              onChange={handleImageChange}
            />
          </label>
        </div>

        <div className="update-form-buttons">
          <button type="submit" className="update-submit-btn">
            Update Product
          </button>
          <button
            type="button"
            className="update-cancel-btn"
            onClick={() => {
              const destination = location.state?.fromDashboard ? "/dashboard" : "/inventory";
              navigate(destination);
            }}
          >
            Cancel
          </button>
        </div>

        {message && <p className="update-message-text">{message}</p>}
      </form>
    </div>
  );
};

export default UpdateProduct;
