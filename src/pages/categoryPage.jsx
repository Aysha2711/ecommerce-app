// src/pages/CategoryPage.jsx
import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import axios from "axios";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FaStar } from "react-icons/fa";
import { addToCart } from "../services/services";
import SuccessDialog from "./successLog";
import "../styles/categoryPage.css";

const CategoryPage = () => {
  const { categoryName } = useParams();
  const [products, setProducts] = useState([]);
  const [visibleCount, setVisibleCount] = useState(8);
  const [showSuccess, setShowSuccess] = useState(false);

  const BASE_URL = "http://localhost:5000";

  const handleAddToCart = async (productId) => {
    const userId = localStorage.getItem('userId') || 1;
    const response = await addToCart({ userId, productId, quantity: 1 });
    if (response.ok) {
      setShowSuccess(true);
    } else {
      alert('Failed to add item to cart');
    }
  };

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/products`);
        const categoryFormatted = categoryName
          .replace(/-/g, " ")
          .toLowerCase();
        const filtered = res.data.filter(
          (p) => p.category?.toLowerCase() === categoryFormatted
        );
        setProducts(filtered);
      } catch (err) {
        console.error("Error fetching category products:", err);
      }
    };
    fetchProducts();
  }, [categoryName, BASE_URL]);

  return (
    <>
      <Navbar />
      <div className="category-container">
        <h2 className="category-title">
          {categoryName.replace(/-/g, " ")}
        </h2>

        <div className="product-grid">
          {products.slice(0, visibleCount).map((p) => (
            <div className="product-card" key={p._id || p.id}>
              <Link to={`/product-detail/${p._id || p.id}`} state={{ product: p }}>
                <img
                  src={
                    p.images && p.images.length > 0
                      ? `${BASE_URL}${p.images[0]}`
                      : "/placeholder1.jpg"
                  }
                  alt={p.name}
                  className="product-img"
                />
              </Link>

              <div className="product-info">
                <h3 className="product-name">{p.name}</h3>
                <p className={`brand ${p.stock > 0 ? "in-stock" : "out-stock"}`}>
                  {p.stock > 0 ? "In Stock" : "Out of Stock"}
                </p>
                <p className="price">Rs. {p.price}</p>

                <div className="bottom-row">
                  <div className="rating">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <FaStar key={i} color="#FFD700" />
                    ))}
                    <span>4.8</span>
                  </div>
                  <button 
                    className="add-btn" 
                    onClick={() => handleAddToCart(p.id)}
                    disabled={p.stock === 0}
                  >
                    + Add
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {visibleCount < products.length && (
          <button className="show-more" onClick={() => setVisibleCount(products.length)}>
            Show More ⟳
          </button>
        )}
      </div>
      <Footer />
      {showSuccess && (
        <SuccessDialog 
          message="Item added to cart successfully!" 
          onClose={() => setShowSuccess(false)} 
        />
      )}
    </>
  );
};

export default CategoryPage;
