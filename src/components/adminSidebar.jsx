import React from "react";
import { useNavigate } from "react-router-dom";
import {
  FaBox,
  FaShoppingCart,
  FaUsers,
  FaChartLine,
  FaUserShield,
  
} from "react-icons/fa";
import "../components/adminSidebar.css";

const AdminSidebar = ({ activeItem = "Dashboard" }) => {
  const navigate = useNavigate();

  const menuItems = [
    { label: "Dashboard", icon: <FaChartLine />, path: "/dashboard" },
    { label: "Inventory", icon: <FaBox />, path: "/inventory" },
    { label: "Orders", icon: <FaShoppingCart />, path: "/orders" },
    { label: "Users", icon: <FaUsers />, path: "/users" },
    { label: "Manage Admin", icon: <FaUserShield />, path: "/admin-list" },
  ];

  const handleNavigation = (path) => {
    navigate(path);
  };

  return (
    <aside className="admin-sidebar">
      <div className="sidebar-top">Admin panel</div>
      <ul className="sidebar-list">
        {menuItems.map((item) => (
          <li
            key={item.label}
            className={`sidebar-item ${activeItem === item.label ? "active" : ""}`}
            onClick={() => handleNavigation(item.path)}
          >
            <span className="sidebar-icon">{item.icon}</span> {item.label}
          </li>
        ))}
      </ul>
    </aside>
  );
};

export default AdminSidebar;
