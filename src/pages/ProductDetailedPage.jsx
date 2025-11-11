import React, { useState, useEffect, useMemo } from "react";
import { useNavigate, useLocation, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/ProductDetailedPage.css";
import { FaStar, FaTruck, FaLock, FaTimes } from "react-icons/fa";
import { addToCart, getProductById } from "../services/services";
import SuccessDialog from "./successLog";

const BASE_URL = "http://localhost:5000"; // Backend URL for images

const ProductDetailPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const [product, setProduct] = useState(location.state?.product || null);
  const [loading, setLoading] = useState(!product);
  const [quantity, setQuantity] = useState(1);
  const [showSuccess, setShowSuccess] = useState(false);

  // Fetch product data if not available from state
  useEffect(() => {
    const fetchProduct = async () => {
      if (!product && id) {
        setLoading(true);
        const response = await getProductById(id);
        if (response.ok) {
          setProduct(response.data);
        }
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id, product]);

  // Always initialize images & mainImage
  const images = useMemo(() =>
    product?.images && product.images.length > 0
      ? product.images.map((img) => `${BASE_URL}${img}`)
      : ["/placeholder1.jpg"],
    [product?.images]
  );
  const [mainImage, setMainImage] = useState(images[0]);

  // Update main image when product changes
  useEffect(() => {
    if (images.length > 0) {
      setMainImage(images[0]);
    }
  }, [images]);

  const handleAddToCart = async () => {
    const userId = localStorage.getItem('userId') || 1;
    const response = await addToCart({ userId, productId: product.id, quantity });
    if (response.ok) {
      setShowSuccess(true);
    } else {
      alert('Failed to add item to cart');
    }
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  // Loading state
  if (loading) {
    return (
      <>
        <Navbar />
        <div style={{ padding: "50px", textAlign: "center" }}>
          <h2>Loading product...</h2>
        </div>
        <Footer />
      </>
    );
  }

  // Early return if product not found
  if (!product) {
    return (
      <>
        <Navbar />
        <div style={{ padding: "50px", textAlign: "center" }}>
          <h2>Product not found.</h2>
          <button
            style={{
              marginTop: "20px",
              padding: "10px 20px",
              backgroundColor: "#2e8b57",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
            onClick={() => navigate("/shop")}
          >
            Go Back to Shop
          </button>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Navbar />

      {/* Close button at top-right of the page */}
      <button className="close-btn-detail" onClick={() => navigate("/shop")}>
        <FaTimes />
      </button>

      <div className="product-detail-container">
        {/* Main Section */}
        <div className="product-main">
          {/* Left Section: Images */}
          <div className="product-images">
            <img src={mainImage} alt={product.name} className="main-img" />
            <div className="thumbnail-row">
              {images.map((thumb, index) => (
                <img
                  key={index}
                  src={thumb}
                  alt={`thumb-${index}`}
                  className={`thumb-img ${
                    mainImage === thumb ? "active-thumb" : ""
                  }`}
                  onClick={() => setMainImage(thumb)}
                />
              ))}
            </div>
          </div>

          {/* Right Section: Info */}
          <div className="product-info">
            <h2>{product.name}</h2>
            <p className="brand">Brand: {product.brand || "N/A"}</p>
            <div className="rating">
              <FaStar className="star-icon" />
              <span>{product.rating || "4.8"}</span>
              <p>({product.reviewCount || 124} reviews)</p>
            </div>
            <h3 className="price">Rs. {product.price}</h3>
            <p
              className={`stock ${
                product.stock < 30 ? "low-stock" : "in-stock"
              }`}
            >
              {product.stock < 30 ? "Low Stock" : "In Stock"}
            </p>

            <div className="description">
              <h4>Description</h4>
              <p>{product.description}</p>
            </div>

            {product.features && (
              <div className="features">
                <h4>Key Features</h4>
                <ul>
                  {product.features.map((feature, idx) => (
                    <li key={idx}>{feature}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="cart-section">
              <div className="quantity">
                <button onClick={() => handleQuantityChange(-1)} disabled={quantity <= 1}>-</button>
                <span>{quantity}</span>
                <button onClick={() => handleQuantityChange(1)} disabled={quantity >= product.stock}>+</button>
              </div>
              <button 
                className="add-to-cart-btn" 
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                Add to Cart
              </button>
            </div>

            <div className="shipping-info">
              <p>
                <FaTruck /> Free shipping orders above Rs. 2000
              </p>
              <p>
                <FaLock /> 100% secure payment
              </p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <div className="related-section">
          <h3>Related Products</h3>
          <div className="related-list">
            {product.relatedProducts?.map((rp, idx) => (
              <div className="related-card" key={idx}>
                <img
                  src={
                    rp.images && rp.images.length > 0
                      ? `${BASE_URL}${rp.images[0]}`
                      : "/placeholder1.jpg"
                  }
                  alt={rp.name}
                />
                <h4>{rp.name}</h4>
                <p className="price">Rs. {rp.price}</p>
                <p className="brand">Brand: {rp.brand}</p>
                <button 
                  className="add-btn"
                  onClick={() => {
                    const userId = localStorage.getItem('userId') || 1;
                    addToCart({ userId, productId: rp.id, quantity: 1 })
                      .then(response => {
                        if (response.ok) setShowSuccess(true);
                        else alert('Failed to add item to cart');
                      });
                  }}
                >
                  Add
                </button>
              </div>
            ))}
          </div>
          {(!product.relatedProducts || product.relatedProducts.length === 0) && (
            <p>No related products found.</p>
          )}
        </div>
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

export default ProductDetailPage;
