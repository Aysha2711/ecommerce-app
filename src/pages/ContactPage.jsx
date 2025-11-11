import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import contactImg from '../assets/contact.jpg';
import "../styles/ContactPage.css";

const ContactUs = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        alert('Message sent successfully!');
        setFormData({ name: '', email: '', message: '' });
      } else {
        alert('Failed to send message. Please try again.');
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to send message. Please try again.');
    }

    setIsSubmitting(false);
  };

  return (
    <>
      <Navbar />
      <div className="contact-page">
        <h2 className="contact-title">Contact Us</h2>
        <div className="contact-banner">
          <div className="banner-text">
            <p className="question-heading">Got questions or feedback?</p>
            <p className="sub-heading">Reach out and we'll get back to you soon.</p>
          </div>
          <div className="banner-image">
            <img src={contactImg} alt="Support Team" />
            
          </div>
        </div>

        <div className="contact-grid">
          {/* Contact Form */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <input 
              type="text" 
              name="name"
              placeholder="Enter your name" 
              value={formData.name}
              onChange={handleChange}
              required 
            />
            <input 
              type="email" 
              name="email"
              placeholder="name@example.com" 
              value={formData.email}
              onChange={handleChange}
              required 
            />
            <textarea 
              name="message"
              placeholder="Your message" 
              rows="6" 
              value={formData.message}
              onChange={handleChange}
              required 
            />
            <p className="privacy-note">We value your privacy. Your email will never be shared.</p>
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Sending...' : 'Send Message'}
            </button>
          </form>

          {/* Contact Info */}
          <div className="contact-info">
            <h3>Contact Information</h3>
            <p><strong>Email</strong><br />support@storemate.com</p>
            <p><strong>Phone</strong><br />+94 897654543</p>
            <p><strong>Working Hours</strong><br />Mon – Fri: 9AM to 6PM</p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ContactUs;
