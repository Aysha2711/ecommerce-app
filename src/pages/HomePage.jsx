// import React from "react";
// import { useNavigate } from "react-router";
// import Navbar from "../components/Navbar";
// import Footer from "../components/Footer";
// import "../styles/HomePage.css";

// import heroImage from "../assets/hero.jpg";
// import cat1 from "../assets/cat1.jpg";
// import cat2 from "../assets/cat2.jpg";
// import cat3 from "../assets/cat3.jpeg";
// import cat4 from "../assets/cat4.jpg";
// import cat5 from "../assets/cat5.png";

// const categories = [
//   { img: cat1, name: "Daily Essentials: Rice, wheat flour, oats, pasta, Lentils, beans, chickpeas, Sugar, salt, cooking oils, ghee" },
//   { img: cat2, name: "Snacks & Packaged: Biscuits, chips, cookies, crackers, Instant noodles, cup soups, Chocolates, candies, sweets" },
//   { img: cat3, name: "Household & Cleaning: Detergents, dishwashing liquids, floor cleaners, Soaps, shampoos, toothpaste, Toilet paper, tissues, paper towels" },
//   { img: cat4, name: "Health & Wellness: Dry fruits: almonds, cashews, raisins, Seeds: chia, sunflower, pumpkin, Protein powders, vitamins" },
//   { img: cat5, name: "Beverages: Tea, coffee, cocoa, Packaged juices, soft drinks, energy drinks, Powdered milk, flavored milk packs" }
// ];

// const HomePage = () => {

//   const navigate = useNavigate();
//   return (
//     <>
//       <Navbar />

//       {/* Hero Section */}
//       <section
//         className="hero-section"
//         style={{ backgroundImage: `url(${heroImage})` }}
//       >
//         <div className="overlay"></div>
//         <div className="hero-content left-align">
//           <h1>Your Daily Essentials, Delivered</h1>
//           <p>
//             Shop for long-lasting groceries and household items. Fresh quality,
//             great prices, delivered to your door.
//           </p>
//           <button className="shop-now-btn" onClick={() => navigate("/shop")}>Shop Now</button>
//         </div>
//       </section>

//       {/* Info Section */}
//       <section className="info-section full-width">
//         <div className="info-card">
//           <i className="fa fa-truck"></i>
//           <div>
//             <h4>Free Shipping</h4>
//             <p>On Orders above Rs. 2500</p>
//           </div>
//         </div>
//         <div className="info-card">
//           <i className="fa fa-lock"></i>
//           <div>
//             <h4>Secure Payment</h4>
//             <p>100% secure transactions</p>
//           </div>
//         </div>
//         <div className="info-card">
//           <i className="fa fa-clock"></i>
//           <div>
//             <h4>Quick Delivery</h4>
//             <p>Delivered within 2–3 days</p>
//           </div>
//         </div>
//       </section>

//       {/* Category Section */}
//       <section className="category-section">
//         <h2>Shop by Category</h2>
//         <div className="category-carousel">
//           {categories.map((cat, index) => (
//             <div key={index} className="category-card">
//               <img src={cat.img} alt={cat.name} />
//               <div className="category-overlay">
//                 <span>{cat.name}</span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </section>

//       <Footer />
//     </>
//   );
// };

// export default HomePage;

import React from "react";
import { useNavigate } from "react-router";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "../styles/HomePage.css";

import heroImage from "../assets/hero.jpg";
import cat1 from "../assets/cat1.jpg";
import cat2 from "../assets/cat2.jpg";
import cat3 from "../assets/cat3.jpeg";
import cat4 from "../assets/cat4.jpg";
import cat5 from "../assets/cat5.png";

const categories = [
  { img: cat1, name: "Daily Essentials" },
  { img: cat2, name: "Snacks & Packaged" },
  { img: cat3, name: "Household & Cleaning" },
  { img: cat4, name: "Health & Wellness" },
  { img: cat5, name: "Beverages" }
];

const HomePage = () => {
  const navigate = useNavigate();

  const handleCategoryClick = (categoryName) => {
    navigate(`/category/${categoryName.toLowerCase().replace(/\s+/g, "-")}`);
  };

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section
        className="hero-section"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="overlay"></div>
        <div className="hero-content left-align">
          <h1>Your Daily Essentials, Delivered</h1>
          <p>
            Shop for long-lasting groceries and household items. Fresh quality,
            great prices, delivered to your door.
          </p>
          <button className="shop-now-btn" onClick={() => navigate("/shop")}>
            Shop Now
          </button>
        </div>
      </section>

      {/* Info Section */}
      <section className="info-section full-width">
        <div className="info-card">
          <i className="fa fa-truck"></i>
          <div>
            <h4>Free Shipping</h4>
            <p>On Orders above Rs. 2500</p>
          </div>
        </div>
        <div className="info-card">
          <i className="fa fa-lock"></i>
          <div>
            <h4>Secure Payment</h4>
            <p>100% secure transactions</p>
          </div>
        </div>
        <div className="info-card">
          <i className="fa fa-clock"></i>
          <div>
            <h4>Quick Delivery</h4>
            <p>Delivered within 2–3 days</p>
          </div>
        </div>
      </section>

      {/* Category Section */}
      <section className="category-section">
        <h2>Shop by Category</h2>
        <div className="category-carousel">
          {categories.map((cat, index) => (
            <div
              key={index}
              className="category-card"
              onClick={() => handleCategoryClick(cat.name)}
            >
              <img src={cat.img} alt={cat.name} />
              <div className="category-overlay">
                <span>{cat.name}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </>
  );
};

export default HomePage;
