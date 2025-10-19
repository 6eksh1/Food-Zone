import React from "react";
import "./style.css";

function Contact() {
  return (
    <div className="contact-container">
      {/* Decorative Background Circles */}
      <div className="circle top-right"></div>
      <div className="circle bottom-left"></div>

      <h2>Contact Us 📞</h2>

      <p>
        Have any questions or feedback? We'd love to hear from you! Fill out
        the form below and we'll get back to you as soon as possible.
      </p>

      <form className="contact-form">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <textarea placeholder="Your Message"></textarea>
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}

export default Contact;

