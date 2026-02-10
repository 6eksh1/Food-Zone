import { useState } from "react";

export default function Payment() {
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvv, setCvv] = useState("");

  const handlePayment = (e) => {
    e.preventDefault();
    if (cardNumber && expiry && cvv) {
      alert("Payment Successful!");
    } else {
      alert("Please fill in all payment details");
    }
  };

  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "80vh",
      backgroundColor: "#f0f2f5"
    }}>
      <div style={{
        backgroundColor: "white",
        padding: "30px",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        width: "350px"
      }}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Payment</h2>
        <form onSubmit={handlePayment} style={{ display: "flex", flexDirection: "column" }}>
          <label>Card Number:</label>
          <input 
            type="text"
            value={cardNumber}
            onChange={(e) => setCardNumber(e.target.value)}
            placeholder="1234 5678 9012 3456"
            style={{ padding: "10px", margin: "8px 0", borderRadius: "5px", border: "1px solid #ccc" }}
          />

          <label>Expiry Date:</label>
          <input 
            type="text"
            value={expiry}
            onChange={(e) => setExpiry(e.target.value)}
            placeholder="MM/YY"
            style={{ padding: "10px", margin: "8px 0", borderRadius: "5px", border: "1px solid #ccc" }}
          />

          <label>CVV:</label>
          <input 
            type="password"
            value={cvv}
            onChange={(e) => setCvv(e.target.value)}
            placeholder="123"
            style={{ padding: "10px", margin: "8px 0", borderRadius: "5px", border: "1px solid #ccc" }}
          />

          <button 
            type="submit"
            style={{
              padding: "10px",
              marginTop: "15px",
              borderRadius: "5px",
              border: "none",
              backgroundColor: "#4CAF50",
              color: "white",
              cursor: "pointer"
            }}
          >
            Pay Now
          </button>
        </form>
      </div>
    </div>
  );
}
