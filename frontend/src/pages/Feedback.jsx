import { useState } from "react";

export default function Feedback() {
  const [reviews, setReviews] = useState([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name && message) {
      const newReview = {
        id: Date.now(),
        name,
        message
      };
      setReviews([newReview, ...reviews]); // Add new review at top
      setName("");
      setMessage("");
    } else {
      alert("Please fill in both fields");
    }
  };

  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      padding: "20px",
      minHeight: "80vh",
      backgroundColor: "#f0f2f5"
    }}>
      <div style={{
        backgroundColor: "white",
        padding: "30px",
        borderRadius: "10px",
        boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
        width: "400px",
        marginBottom: "30px"
      }}>
        <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Give Feedback</h2>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" }}>
          <label>Name:</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your Name"
            style={{ padding: "10px", margin: "8px 0", borderRadius: "5px", border: "1px solid #ccc" }}
          />

          <label>Review:</label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write your feedback here..."
            style={{ padding: "10px", margin: "8px 0", borderRadius: "5px", border: "1px solid #ccc", resize: "vertical" }}
            rows={4}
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
            Submit
          </button>
        </form>
      </div>

      <div style={{ width: "400px" }}>
        <h3>Customer Reviews</h3>
        {reviews.length === 0 && <p>No reviews yet. Be the first!</p>}
        {reviews.map((review) => (
          <div key={review.id} style={{
            backgroundColor: "white",
            padding: "15px",
            borderRadius: "8px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            marginBottom: "10px"
          }}>
            <strong>{review.name}</strong>
            <p>{review.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
