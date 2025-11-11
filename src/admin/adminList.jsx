import React, { useState, useEffect, useCallback } from "react";
import "../styles/adminList.css";
import { FaCog, FaSignOutAlt, FaEye, FaEdit, FaTrash, FaTimes } from "react-icons/fa";
import Footer from "../components/Footer";
import AdminSidebar from "../components/adminSidebar";
import { useNavigate } from "react-router";
import { getAllAdmins, updateAdmin, deleteAdmin } from "../services/services";

const AdminList = () => {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);
  const [modalMode, setModalMode] = useState("view"); // "view" or "edit"
  const [selectedAdmin, setSelectedAdmin] = useState(null);
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editForm, setEditForm] = useState({ full_name: '', email: '', password: '', confirmPassword: '' });
  const [message, setMessage] = useState('');

  const fetchAdmins = useCallback(async () => {
    const response = await getAllAdmins();
    if (response.ok) {
      setAdmins(response.data.admins || []);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchAdmins();
  }, [fetchAdmins]);

  const handleView = (admin) => {
    setSelectedAdmin(admin);
    setModalMode("view");
    setShowModal(true);
  };

  const handleEdit = (admin) => {
    setSelectedAdmin(admin);
    setEditForm({ full_name: admin.full_name, email: admin.email, password: '', confirmPassword: '' });
    setModalMode("edit");
    setShowModal(true);
  };

  const handleUpdate = async () => {
    if (editForm.password && editForm.password !== editForm.confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    const updateData = {
      full_name: editForm.full_name,
      email: editForm.email
    };

    if (editForm.password.trim() !== '') {
      updateData.password = editForm.password;
    }

    const { ok, data } = await updateAdmin(selectedAdmin.id, updateData);
    if (ok) {
      setMessage("✅ Admin updated successfully!");
      fetchAdmins();
      closeModal();
      setTimeout(() => setMessage(""), 3000);
    } else {
      setMessage(data.message || "Failed to update admin");
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this admin?")) {
      const { ok, data } = await deleteAdmin(id);
      if (ok) {
        setMessage("✅ Admin deleted successfully!");
        fetchAdmins();
        setTimeout(() => setMessage(""), 3000);
      } else {
        setMessage(data.message || "Failed to delete admin");
      }
    }
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedAdmin(null);
    setEditForm({ full_name: '', email: '', password: '', confirmPassword: '' });
    setMessage('');
  };

  return (
    <>
      <div className="admin-page">
        <AdminSidebar activeItem="Admins" />

        <main className="adminlist-content">
          <header className="admin-header">
            <h1 className="page-title">Admin Management</h1>
            <div className="header-right">
              <button className="icon-btn"><FaCog /></button>
              <button className="icon-btn" onClick={() => navigate("/")}><FaSignOutAlt /></button>
            </div>
          </header>

          <div className="admins-header">
            <button className="export-btn" onClick={() => navigate("/add-admin")}>
              Add New Admin
            </button>
          </div>

          <div className="admins-table-container">
            <h3>Admin List</h3>
            {loading ? (
              <div>Loading...</div>
            ) : (
            <table className="admins-table">
              <thead>
                <tr>
                  <th>Full Name</th>
                  <th>Email</th>
                  <th>Sign In Date</th>
                  <th>Last Access</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {admins.map((admin) => (
                  <tr key={admin.id}>
                    <td>{admin.full_name}</td>
                    <td>{admin.email}</td>
                    <td>{new Date(admin.created_at).toLocaleDateString()}</td>
                    <td>N/A</td>
                    <td className="actions">
                      <FaEye
                        className="action-icon view"
                        onClick={() => handleView(admin)}
                      />
                      <FaEdit
                        className="action-icon edit"
                        onClick={() => handleEdit(admin)}
                      />
                      <FaTrash
                        className="action-icon delete"
                        onClick={() => handleDelete(admin.id)}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            )}
          </div>
          
          {message && (
            <div className="message-container" style={{position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', background: '#4CAF50', color: 'white', padding: '15px 25px', borderRadius: '8px', zIndex: 1000, textAlign: 'center', boxShadow: '0 4px 6px rgba(0,0,0,0.1)'}}>
              <p style={{margin: 0, fontSize: '16px'}}>{message}</p>
            </div>
          )}
        </main>
      </div>

      {/* === MODAL === */}
      {showModal && selectedAdmin && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>
                {modalMode === "view" ? "Admin Details" : "Edit Admin"}
              </h3>
              <FaTimes className="close-icon" onClick={closeModal} />
            </div>

            <div className="modal-body">
              {modalMode === "view" ? (
                <div className="admin-info">
                  <p><strong>Full Name:</strong> {selectedAdmin.full_name}</p>
                  <p><strong>Email:</strong> {selectedAdmin.email}</p>
                  <p><strong>Sign In Date:</strong> {new Date(selectedAdmin.created_at).toLocaleDateString()}</p>
                  <p><strong>Last Access:</strong> N/A</p>
                </div>
              ) : (
                <form className="edit-form">
                  <div className="form-group">
                    <label>Full Name</label>
                    <input 
                      type="text" 
                      value={editForm.full_name}
                      onChange={(e) => setEditForm({...editForm, full_name: e.target.value})}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Email</label>
                    <input 
                      type="email" 
                      value={editForm.email}
                      onChange={(e) => setEditForm({...editForm, email: e.target.value})}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>New Password (Optional - leave blank to keep current)</label>
                    <input 
                      type="password" 
                      placeholder="Enter new password (optional)"
                      value={editForm.password}
                      onChange={(e) => setEditForm({...editForm, password: e.target.value})}
                    />
                  </div>

                  <div className="form-group">
                    <label>Confirm Password</label>
                    <input 
                      type="password" 
                      placeholder="Confirm new password"
                      value={editForm.confirmPassword}
                      onChange={(e) => setEditForm({...editForm, confirmPassword: e.target.value})}
                    />
                  </div>

                  <div className="edit-btns">
                    <button type="button" className="save-btn" onClick={handleUpdate}>Update</button>
                    <button
                      type="button"
                      className="cancel-btn"
                      onClick={closeModal}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      )}

      <Footer />
    </>
  );
};

export default AdminList;
