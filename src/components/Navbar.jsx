// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom"; 
// import "./Navbar.css";
// import logo from "../assets/logo.png";
// import { FaShoppingCart, FaUser, FaSearch } from "react-icons/fa";

// const Navbar = () => {
//   const [isCategoryOpen, setIsCategoryOpen] = useState(false);
//   const navigate = useNavigate(); 
  

//   const toggleCategory = () => {
//     setIsCategoryOpen(!isCategoryOpen);
//   };

//   return (
//     <nav className="navbar">
//       <div className="nav-left">
//         <img src={logo} alt="Logo" className="logo" />
//       </div>

//       <ul className="nav-links">
//         <li onClick={() => navigate("/")}>Home</li>

       
//         <li className="dropdown" onClick={toggleCategory}>
//           Category ▾
//           {isCategoryOpen && (
//             <ul className="dropdown-list">
//               <li>Daily Essentials</li>
//               <li>Snacks & Packaged</li>
//               <li>Beverages</li>
//               <li>Health & Wellness</li>
//               <li>Household & Cleaning</li>
//             </ul>
//           )}
//         </li>

//         <li onClick={() => navigate("/shop")}>Shop</li>
//         <li onClick={() => navigate("/contact")}>Contact</li>
//       </ul>

//       <div className="nav-right">
//         <div className="search-bar">
//           <FaSearch className="search-icon" />
//           <input type="text" placeholder="Search products..." />
//         </div>
//         <div className="nav-icons">
//           <FaShoppingCart className="icon" onClick={() => navigate("/cart")} />
//           <FaUser className="icon" onClick={() => navigate("/login")}/>
//         </div>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;


// src/components/Navbar.jsx
import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";
import logo from "../assets/logo.png";
import { FaShoppingCart, FaUser, FaSearch, FaSignOutAlt } from "react-icons/fa";
import { getAllProducts } from "../services/services";

const Navbar = () => {
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const navigate = useNavigate();

  const fetchProducts = useCallback(async () => {
    const response = await getAllProducts();
    if (response.ok) {
      setProducts(response.data || []);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
    checkAuthStatus();
  }, [fetchProducts]);

  const checkAuthStatus = () => {
    const token = localStorage.getItem('token');
    const name = localStorage.getItem('userName');
    setIsLoggedIn(!!token);
    setUserName(name || '');
  };

  const toggleCategory = () => setIsCategoryOpen(!isCategoryOpen);

  const handleCategorySelect = (category) => {
    setIsCategoryOpen(false);
    navigate(`/category/${category.toLowerCase().replace(/\s+/g, "-")}`);
  };

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    
    if (query.length > 0) {
      const filtered = products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 5);
      setFilteredProducts(filtered);
      setShowSuggestions(true);
    } else {
      setShowSuggestions(false);
    }
  };

  // Close suggestions when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (!event.target.closest('.search-bar')) {
        setShowSuggestions(false);
      }
    };
    
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleProductSelect = (product) => {
    setSearchQuery("");
    setShowSuggestions(false);
    navigate(`/product-detail/${product.id}`, { state: { product } });
  };

  return (
    <nav className="navbar">
      <div className="nav-left" onClick={() => navigate("/")}>
        <img src={logo} alt="Logo" className="logo" />
      </div>

      <ul className="nav-links">
        <li onClick={() => navigate("/")}>Home</li>

        <li className="dropdown" onClick={toggleCategory}>
          Category ▾
          {isCategoryOpen && (
            <ul className="dropdown-list">
              <li onClick={() => handleCategorySelect("Daily Essentials")}>Daily Essentials</li>
              <li onClick={() => handleCategorySelect("Snacks & Packaged")}>Snacks & Packaged</li>
              <li onClick={() => handleCategorySelect("Beverages")}>Beverages</li>
              <li onClick={() => handleCategorySelect("Health & Wellness")}>Health & Wellness</li>
              <li onClick={() => handleCategorySelect("Household & Cleaning")}>Household & Cleaning</li>
            </ul>
          )}
        </li>

        <li onClick={() => navigate("/shop")}>Shop</li>
        <li onClick={() => navigate("/my-orders")}>My Orders</li>
        <li onClick={() => navigate("/contact")}>Contact</li>
      </ul>

      <div className="nav-right">
        <div className="search-bar" style={{position: 'relative'}}>
          <FaSearch className="search-icon" />
          <input 
            type="text" 
            placeholder="Search products..." 
            value={searchQuery}
            onChange={handleSearchChange}
          />
          {showSuggestions && filteredProducts.length > 0 && (
            <div style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              backgroundColor: 'white',
              border: '1px solid #ddd',
              borderRadius: '5px',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              zIndex: 1000,
              maxHeight: '200px',
              overflowY: 'auto'
            }}>
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleProductSelect(product);
                  }}
                  style={{
                    padding: '10px 15px',
                    cursor: 'pointer',
                    borderBottom: '1px solid #eee',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f5f5f5'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
                >
                  <img 
                    src={product.images && product.images.length > 0 ? `http://localhost:5000${product.images[0]}` : '/default-image.jpg'}
                    alt={product.name}
                    style={{width: '30px', height: '30px', objectFit: 'contain', borderRadius: '3px'}}
                  />
                  <div>
                    <div style={{fontSize: '14px', fontWeight: '500'}}>{product.name}</div>
                    <div style={{fontSize: '12px', color: '#666'}}>Rs. {product.price}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="nav-icons">
          <FaShoppingCart className="icon" onClick={() => navigate("/cart")} />
          {isLoggedIn ? (
            <>
              <div className="user-avatar" onClick={() => navigate('/login')}>
                {userName.charAt(0).toUpperCase()}
              </div>
              <FaSignOutAlt className="icon" onClick={() => setShowLogoutModal(true)} />
            </>
          ) : (
            <FaUser className="icon" onClick={() => navigate("/login")} />
          )}
        </div>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="logout-modal-overlay" onClick={() => setShowLogoutModal(false)}>
          <div className="logout-modal" onClick={(e) => e.stopPropagation()}>
            <h3>Confirm Logout</h3>
            <p>Are you sure you want to logout?</p>
            <div className="logout-modal-buttons">
              <button 
                className="logout-confirm-btn" 
                onClick={() => {
                  localStorage.removeItem('token');
                  localStorage.removeItem('userId');
                  localStorage.removeItem('userName');
                  setIsLoggedIn(false);
                  setUserName('');
                  setShowLogoutModal(false);
                  navigate('/');
                }}
              >
                Logout
              </button>
              <button 
                className="logout-cancel-btn" 
                onClick={() => setShowLogoutModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
