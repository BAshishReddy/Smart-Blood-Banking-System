import React, { useState } from "react";
import "../styles/Contact.css";

const faqs = [
  {
    question: "How can I become a blood donor?",
    answer: "You can register on our platform and schedule a donation at a nearby hospital or camp.",
  },
  {
    question: "Is my personal information safe?",
    answer: "Yes, we prioritize privacy and your data is encrypted and secured.",
  },
  {
    question: "Can I cancel a blood request after submission?",
    answer: "Yes, you can cancel any request from your dashboard within 24 hours.",
  },
];

const Contact = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="contact-page">
      <div className="contact-card">
        <h1>Contact Us</h1>
        <p>Have questions or need assistance? Reach out below — we're here to help!</p>

        <form className="contact-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows="5" required></textarea>
          <button type="submit">Send Message</button>
        </form>

        <div className="contact-info">
          <h2>Get in Touch</h2>
          <p><strong>Email:</strong> support@lifelineconnect.com</p>
          <p><strong>Phone:</strong> +91 98765 43210</p>
          <p><strong>Address:</strong> 123 Lifeline Avenue, Hyderabad, India</p>
        </div>

        <div className="faq-section">
          <h2>Frequently Asked Questions</h2>
          {faqs.map((faq, i) => (
            <div key={i} className="faq-item">
              <button
                className={`faq-question ${openIndex === i ? "open" : ""}`}
                onClick={() => toggleFAQ(i)}
              >
                {faq.question}
              </button>
              {openIndex === i && <div className="faq-answer">{faq.answer}</div>}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Contact;
