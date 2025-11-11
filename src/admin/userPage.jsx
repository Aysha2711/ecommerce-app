import React, { useState, useEffect, useCallback } from "react";
import "../styles/userPage.css";
import { FaCog, FaSignOutAlt, FaEye, FaTimes } from "react-icons/fa";
import Footer from "../components/Footer";
import AdminSidebar from "../components/adminSidebar";
import { useNavigate } from "react-router";
import { getAllUsers } from "../services/services";

const User = () => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  const fetchUsers = useCallback(async () => {
    const response = await getAllUsers();
    if (response.ok) {
      setUsers(response.data.users || []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  if (loading) return <div>Loading...</div>;

  const handleViewUser = (user) => {
    setSelectedUser(user);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedUser(null);
  };

  return (
    <>
      <div className="admin-page">
        {/* Sidebar */}
        <AdminSidebar activeItem="Users" />

        {/* Main Content */}
        <main className="orders-content">
          <header className="admin-header">
            <div className="header-left">
              <h1 className="page-title">User Management</h1>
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

          <div className="orders-header">
          </div>

          <div className="orders-table-container">
            <h3>Registered Users</h3>
            <table className="orders-table">
              <thead>
                <tr>
                  <th>User ID</th>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Sign In Date</th>
                  <th>Last Access</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>USR-{user.id}</td>
                    <td>{user.full_name}</td>
                    <td>{user.email}</td>
                    <td>{new Date(user.created_at).toLocaleDateString()}</td>
                    <td>{user.last_access ? new Date(user.last_access).toLocaleString() : 'Never'}</td>
                    <td>
                      <FaEye
                        className="view-icon"
                        onClick={() => handleViewUser(user)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>

      {/* === Modal === */}
      {showModal && selectedUser && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>User Details - USR-{selectedUser.id}</h3>
              <FaTimes className="close-icon" onClick={closeModal} />
            </div>

            <div className="modal-body">
              <div className="order-info">
                <p><strong>Name:</strong> {selectedUser.full_name}</p>
                <p><strong>Email:</strong> {selectedUser.email}</p>
                <p><strong>Sign In Date:</strong> {new Date(selectedUser.created_at).toLocaleDateString()}</p>
                <p><strong>Last Access:</strong> {selectedUser.last_access ? new Date(selectedUser.last_access).toLocaleString() : 'Never'}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default User;
