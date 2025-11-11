import React from "react";
import "../styles/successLog.css";
import { FaCheckCircle } from "react-icons/fa";

const SuccessDialog = ({ message, onClose }) => {
  return (
    <div className="success-dialog-overlay">
      <div className="success-dialog-box">
        <FaCheckCircle className="success-icon" />
        <h3 className="success-title">Success!</h3>
        <p className="success-message">{message}</p>
        <button className="success-ok-btn" onClick={onClose}>
          OK
        </button>
      </div>
    </div>
  );
};

export default SuccessDialog;
