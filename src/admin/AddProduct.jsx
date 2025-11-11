import React, { useState } from "react";
import { FaPlus, FaTimes, FaChevronDown } from "react-icons/fa";
import { addProduct as addProductAPI } from "../services/services";
import "../styles/AddProduct.css";

const AddProductForm = ({ onClose }) => {
  const [images, setImages] = useState([{ file: null, preview: null }]);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [showDropdown, setShowDropdown] = useState(false);
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [description, setDescription] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const categories = [
    "Daily Essentials",
    "Snacks & Packaged",
    "Beverages",
    "Health & Wellness",
    "Household & Cleaning",
    "Others",
  ];

  const handleFileSelect = (index, e) => {
    const file = e.target.files[0];
    if (file) {
      const newImages = [...images];
      newImages[index] = { file, preview: URL.createObjectURL(file) };
      setImages(newImages);
    }
  };

  const handleRemoveImage = (index) => {
    const newImages = [...images];
    newImages.splice(index, 1);
    setImages(newImages.length > 0 ? newImages : [{ file: null, preview: null }]);
  };

  const handleAddImageBox = () => {
    setImages([...images, { file: null, preview: null }]);
  };

  const handleCategorySelect = (cat) => {
    setCategory(cat);
    setShowDropdown(false);
  };

  const resetForm = () => {
    setName("");
    setCategory("");
    setPrice("");
    setStock("");
    setDescription("");
    setImages([{ file: null, preview: null }]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    if (!name || !category || !price || !stock || !description) {
      setMessage("Please fill all required fields!");
      setLoading(false);
      return;
    }

    const formData = new FormData();
    formData.append("name", name);
    formData.append("category", category);
    formData.append("price", price);
    formData.append("stock", stock);
    formData.append("description", description);

    images.forEach((img) => {
      if (img?.file) formData.append("images", img.file);
    });

    const response = await addProductAPI(formData);

    if (response.ok) {
      setMessage("Product added successfully!");
      resetForm();
      setTimeout(() => {
        setMessage("");
        if (onClose) onClose();
      }, 2500);
    } else {
      setMessage(`${response.data?.message || "Failed to add product"}`);
    }

    setLoading(false);
  };

  return (
    <div className="add-product-form-wrapper">
      {onClose && (
        <button className="form-close-btn" onClick={onClose}>
          <FaTimes />
        </button>
      )}
      <h2 className="form-title">Add New Product</h2>

      <form onSubmit={handleSubmit} className="add-product-form">
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        {/* Category Dropdown */}
        <div className="dropdown-wrapper">
          <div
            className="dropdown-toggle"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            {category || "Select a Category"}
            <FaChevronDown className="dropdown-icon" />
          </div>

          {showDropdown && (
            <ul className="dropdown-list">
              {categories.map((cat, index) => (
                <li
                  key={index}
                  onClick={() => handleCategorySelect(cat)}
                  className="dropdown-item"
                >
                  {cat}
                </li>
              ))}
            </ul>
          )}
        </div>

        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Stock Quantity"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          required
        />

        <textarea
          placeholder="Product Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />

        {/* Dynamic Image Uploads */}
        <div className="product-images">
          {images.map((img, index) => (
            <label key={index} className="image-upload">
              {img.preview ? (
                <>
                  <img src={img.preview} alt={`product-${index}`} />
                  <button
                    type="button"
                    className="remove-image"
                    onClick={() => handleRemoveImage(index)}
                  >
                    <FaTimes />
                  </button>
                </>
              ) : (
                <div className="placeholder">
                  <FaPlus className="placeholder-icon" />
                  <span className="placeholder-text">Add Image</span>
                </div>
              )}
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => handleFileSelect(index, e)}
              />
            </label>
          ))}
        </div>

        {/* Add More Button */}
        <button
          type="button"
          className="add-more-btn"
          onClick={handleAddImageBox}
        >
          + More Image
        </button>

        <div className="form-buttons">
          <button type="submit" className="submit-btn" disabled={loading}>
            {loading ? "Adding..." : "Add Product"}
          </button>
          <button
            type="button"
            className="cancel-btn"
            onClick={resetForm}
            disabled={loading}
          >
            Cancel
          </button>
        </div>

        {message && <p className="message-text">{message}</p>}
      </form>
    </div>
  );
};

export default AddProductForm;
