import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/ShopPage.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { FaStar } from "react-icons/fa";
import axios from "axios";
import { addToCart } from "../services/services";
import SuccessDialog from "./successLog";

const ShopPage = () => {
  const [products, setProducts] = useState([]);
  const [visibleCount, setVisibleCount] = useState(8); // show first 8
  const [filters, setFilters] = useState({
    rating: "",
    priceMin: "",
    priceMax: "",
    tag: "",
  });
  const [showPriceInputs, setShowPriceInputs] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const BASE_URL = "http://localhost:5000"; // Backend URL
  
  const handleAddToCart = async (productId) => {
    const userId = localStorage.getItem('userId') || 1;
    const response = await addToCart({ userId, productId, quantity: 1 });
    if (response.ok) {
      setShowSuccess(true);
    } else {
      alert('Failed to add item to cart');
    }
  };

  // Fetch products from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/api/products`);
        setProducts(res.data);
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };
    fetchProducts();
  }, [BASE_URL]);

  // Show all remaining products
  const handleShowMore = () => setVisibleCount(products.length);

  // Filter products
  const filteredProducts = products
    .filter((p) => (filters.rating ? 4.8 >= Number(filters.rating) : true)) // default rating for UI
    .filter((p) => (filters.priceMin ? p.price >= Number(filters.priceMin) : true))
    .filter((p) => (filters.priceMax ? p.price <= Number(filters.priceMax) : true))
    .filter((p) =>
      filters.tag === "new"
        ? new Date(p.created_at) > new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)
        : filters.tag === "freeshipping"
        ? p.freeShipping
        : filters.tag === "offer"
        ? p.offer
        : true
    );

  return (
    <>
      <Navbar />
      <div className="shop-container">
        <h2 className="shop-title">All Products</h2>

        {/* Filter Bar */}
        <div className="filter-bar">
          {/* Price Filter */}
          <div className="dropdown-container">
            <label>Price:</label>
            <button
              className="price-dropdown-btn"
              onClick={() => setShowPriceInputs(!showPriceInputs)}
            >
              Filter by Price
            </button>
            {showPriceInputs && (
              <div className="price-range-dropdown">
                <input
                  type="number"
                  placeholder="Min"
                  value={filters.priceMin}
                  onChange={(e) => setFilters({ ...filters, priceMin: e.target.value })}
                />
                <input
                  type="number"
                  placeholder="Max"
                  value={filters.priceMax}
                  onChange={(e) => setFilters({ ...filters, priceMax: e.target.value })}
                />
              </div>
            )}
          </div>

          {/* Rating Filter */}
          <div className="dropdown-container">
            <label>Rating:</label>
            <div className="custom-dropdown">
              <select
                value={filters.rating}
                onChange={(e) => setFilters({ ...filters, rating: e.target.value })}
              >
                <option value="">All Ratings</option>
                <option value="4">★★★★ & above</option>
                <option value="2">★★ & above</option>
                <option value="1">★ & above</option>
              </select>
            </div>
          </div>

          {/* Special Tags */}
          <div className="dropdown-container">
            <label>Special Tags:</label>
            <div className="custom-dropdown">
              <select
                value={filters.tag}
                onChange={(e) => setFilters({ ...filters, tag: e.target.value })}
              >
                <option value="">None</option>
                <option value="new">New Arrivals</option>
                <option value="freeshipping">Free Shipping</option>
                <option value="offer">Offers</option>
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="product-grid">
          {filteredProducts.slice(0, visibleCount).map((p) => (
            <div className="product-card" key={p._id || p.id}>
              {/* First Image */}
              <Link to={`/product-detail/${p._id || p.id}`} state={{ product: p }}>
                <img
                  src={p.images && p.images.length > 0 ? `${BASE_URL}${p.images[0]}` : "/placeholder1.jpg"}
                  alt={p.name}
                  className="product-img"
                />
                
              </Link>

              {/* Product Info */}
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

        {/* Show More Button */}
        {visibleCount < filteredProducts.length && (
          <button className="show-more" onClick={handleShowMore}>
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

export default ShopPage;
