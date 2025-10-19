import React, { useEffect, useState } from "react";
import axios from "axios";

function Menu() {
  const [menuItems, setMenuItems] = useState([
    // fallback hardcoded items in case backend is not ready
    { id: 1, name: "Margherita Pizza", price: "₹299", image: "https://th.bing.com/th/id/OIP.xdqvtVeNlMQc-Tr89xebGwHaJQ?w=130&h=108&c=7&bgcl=ad8c70&r=0&o=6&cb=12&dpr=1.3&pid=13.1" },
    { id: 2, name: "Cheese Burger", price: "₹249", image: "https://th.bing.com/th/id/OIP.XRcAD8siNhJVBezvlIsTYwHaE7?w=140&h=108&c=7&bgcl=1a8755&r=0&o=6&cb=12&dpr=1.3&pid=13.1" },
    { id: 3, name: "Chicken Biryani", price: "₹349", image: "https://th.bing.com/th/id/OIP.43iJhOw9YpqZSrnkQhu58AHaLH?w=76&h=108&c=7&bgcl=d03f65&r=0&o=6&cb=12&dpr=1.3&pid=13.1" },
    { id: 4, name: "Pasta Alfredo", price: "₹199", image: "https://th.bing.com/th/id/OIP.tklF2lYQeho_OoGgCETjCwAAAA?w=138&h=108&c=7&bgcl=8a824e&r=0&o=6&cb=12&dpr=1.3&pid=13.1" },
    { id: 5, name: "Veg Sandwich", price: "₹149", image: "https://th.bing.com/th/id/OIP._lP_byUf2ye5q9t0bN7TbQAAAA?w=139&h=108&c=7&bgcl=50a7c0&r=0&o=6&cb=12&dpr=1.3&pid=13.1" },
    { id: 6, name: "Cold Coffee", price: "₹99", image: "https://th.bing.com/th/id/OIP.8w-OKHpJZ5Rl-6dAVDQicwHaLH?w=120&h=108&c=7&bgcl=e11e93&r=0&o=6&cb=12&dpr=1.3&pid=13.1" },
  ]);

  useEffect(() => {
    // fetch from backend if available
    axios.get("http://localhost:5000/api/menu")
      .then(res => setMenuItems(res.data))
      .catch(err => console.error("Backend fetch failed, using default items", err));
  }, []);

  return (
    <div className="home-container">
      <h2>🍴 Our Menu</h2>
      <div className="menu-grid">
        {menuItems.map(item => (
          <div key={item.id || item._id} className="menu-card">
            <img src={item.image} alt={item.name} />
            <div className="menu-content">
              <h3>{item.name}</h3>
              <p>{item.price}</p>
              <button>Order Now</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Menu;
