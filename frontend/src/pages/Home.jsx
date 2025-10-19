import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Home() {
  const [featuredItems, setFeaturedItems] = useState([]);

  useEffect(() => {
    
    axios.get("http://localhost:5000/api/menu")
      .then(res => {
        
        setFeaturedItems(res.data.slice(0, 3));
      })
      .catch(err => console.error("Failed to fetch featured items", err));
  }, []);

  return (
    <div className="home-container">
      <section className="hero">
        <h1>🍔 Welcome to Food Zone!</h1>
        <p>Delicious meals delivered right to your door.</p>
        <Link to="/menu">
          <button className="btn-primary">View Full Menu</button>
        </Link>
      </section>
          <div className="about-container">
      {/* Decorative Background Circles */}
      <div className="circle top-right"></div>
      <div className="circle bottom-left"></div>
      
      <p>
        The specials on your menu can be a great source of content for your users. 
        You can create specials around festivals, a local event, or just everyday favorites. 
        Keep your customers coming back for more! The time-bound nature of these items creates FOMO 
        and encourages repeat visits.
      </p>

    </div>

      <section className="featured">
        <h2>🌟 Featured Items</h2>
        <div className="menu-grid">
          {featuredItems.length > 0 ? (
            featuredItems.map(item => (
              <div key={item._id || item.id} className="menu-card">
                <img src={item.image} alt={item.name} />
                <div className="menu-content">
                  <h3>{item.name}</h3>
                  <p>{item.price}</p>
                  <button>Order Now</button>
                </div>
              </div>
            ))
          ) : (
            <p>Loading featured items...</p>
          )}
        </div>
      </section>
    </div>
    
  );
}

export default Home;
