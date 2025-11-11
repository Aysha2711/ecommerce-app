import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../styles/inventoryView.css";
import { FaStar, FaTimes } from "react-icons/fa";

const ProductDetailModal = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { product } = location.state || {};

  const baseURL = "http://localhost:5000"; // backend URL for images

  // Always call hooks first
  let parsedImages = [];
  try {
    if (product?.images) {
      parsedImages = typeof product.images === 'string' 
        ? JSON.parse(product.images) 
        : product.images;
    }
  } catch (error) {
    console.error('Error parsing images:', error);
    parsedImages = [];
  }
  
  const images = parsedImages && parsedImages.length > 0
    ? parsedImages.map((img) => `${baseURL}${img}`)
    : ["/placeholder1.jpg", "/placeholder2.jpg", "/placeholder3.jpg"];

  const [mainImage, setMainImage] = useState(images[0]);

  const handleClose = () => {
    // Check if we came from dashboard (referrer or state)
    const referrer = document.referrer;
    if (referrer.includes('/dashboard') || location.state?.fromDashboard) {
      navigate('/dashboard');
    } else {
      navigate('/inventory');
    }
  };

  if (!product) {
    return (
      <div className="product-modal-overlay">
        <div className="product-modal">
          <p>Product not found.</p>
          <button className="close-btn" onClick={handleClose}>
            <FaTimes />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="product-modal-overlay">
      <div className="product-modal">
        <button className="close-btn" onClick={handleClose}>
          <FaTimes />
        </button>

        <div className="product-left">
          <img src={mainImage} alt={product.name} className="main-img" />
          <div className="thumbnail-row">
            {images.map((thumb, i) => (
              <img
                key={i}
                src={thumb}
                alt={`thumb-${i}`}
                className={`thumb-img ${mainImage === thumb ? "active-thumb" : ""}`}
                onClick={() => setMainImage(thumb)}
              />
            ))}
          </div>
        </div>

        <div className="product-right">
          <h2>{product.name}</h2>
          <div className="rating">
            <FaStar className="star-icon" />
            <span>4.8</span>
            <p>(124 reviews)</p>
          </div>
          <h3 className="price">Rs. {product.price}</h3>
          <p className={`stock ${product.stock < 50 ? "low-stock" : "in-stock"}`}>
            {product.stock < 50 ? "Low Stock" : "In Stock"}
          </p>
          <div className="description">
            <h4>Description</h4>
            <p>{product.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailModal;
