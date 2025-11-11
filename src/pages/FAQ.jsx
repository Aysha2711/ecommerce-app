import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const FAQ = () => {
  const faqs = [
    {
      question: "How do I place an order?",
      answer: "Browse our products, add items to cart, proceed to checkout, and complete payment."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept Visa, MasterCard, and Cash on Delivery."
    },
    {
      question: "How long does delivery take?",
      answer: "Standard delivery takes 2-3 business days within the city."
    },
    {
      question: "Can I cancel my order?",
      answer: "Orders can be cancelled within 1 hour of placement if not yet processed."
    },
    {
      question: "Do you offer free shipping?",
      answer: "Yes, free shipping on orders above Rs. 2500."
    }
  ];

  return (
    <>
      <Navbar />
      <div style={{padding: '50px 80px', backgroundColor: '#f8f8f8', minHeight: '80vh'}}>
        <h2 style={{fontSize: '32px', fontWeight: '600', marginBottom: '30px', color: '#333'}}>
          Frequently Asked Questions
        </h2>
        <div style={{maxWidth: '800px'}}>
          {faqs.map((faq, index) => (
            <div key={index} style={{
              backgroundColor: 'white',
              padding: '20px',
              marginBottom: '15px',
              borderRadius: '8px',
              boxShadow: '0 2px 5px rgba(0,0,0,0.1)'
            }}>
              <h4 style={{color: '#2e8b57', marginBottom: '10px'}}>{faq.question}</h4>
              <p style={{color: '#666', lineHeight: '1.6'}}>{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default FAQ;