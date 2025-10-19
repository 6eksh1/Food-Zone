import React from "react";
import "./style.css";

function About() {
  return (
    <div className="about-container">
      {/* Decorative Background Circles */}
      <div className="circle top-right"></div>
      <div className="circle bottom-left"></div>

      <h2>About Us 👨‍🍳</h2>
      
      <p>
        The specials on your menu can be a great source of content for your users. 
        You can create specials around festivals, a local event, or just everyday favorites. 
        Keep your customers coming back for more! The time-bound nature of these items creates FOMO 
        and encourages repeat visits.
      </p>

    </div>
  );
}

export default About;

