import React, { useEffect, useState } from "react";

function BooksList() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("http://localhost:5041/api/Books")
      .then((res) => {
        if (!res.ok) {
          throw new Error("API request failed");
        }
        return res.json();
      })
      .then((data) => {
        setBooks(data);
        setLoading(false);
      })
      .catch((err) => {
        setError("Failed to load data. Please try again.");
        setLoading(false);
      });
  }, []);

  return (
    <div style={{ padding: "25px", maxWidth: "1200px", margin: "auto" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px", color: "#1976d2" }}>
        Books List
      </h1>

      {/* Loading Spinner */}
      {loading && (
        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <div className="spinner" />
          <p style={{ fontSize: "18px", color: "#555", marginTop: "10px" }}>
            Loading books...
          </p>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div
          style={{
            background: "#ffcccc",
            padding: "12px",
            borderRadius: "8px",
            color: "#b30000",
            marginTop: "20px",
            textAlign: "center",
          }}
        >
          {error}
        </div>
      )}

      {/* Books List Grid */}
      <div className="books-grid">
        {!loading &&
          !error &&
          books.map((book) => (
            <div key={book.id} className="book-card">
              <h2
                style={{
                  marginBottom: "10px",
                  fontSize: "22px",
                  color: "#0d47a1",
                }}
              >
                {book.name}
              </h2>

              <p style={{ marginBottom: "8px", color: "#444" }}>
                <strong>Description:</strong> {book.description}
              </p>

              <p style={{ marginBottom: "8px", color: "#444" }}>
                <strong>Price:</strong> ₹{book.price}
              </p>

              <p style={{ color: "#444" }}>
                <strong>Quantity:</strong> {book.quantity}
              </p>
            </div>
          ))}
      </div>

      {/* Component-level CSS */}
      <style>
        {`
          .spinner {
            border: 6px solid #e0e0e0;
            border-top: 6px solid #1976d2;
            border-radius: 50%;
            width: 50px;
            height: 50px;
            animation: spin 0.9s linear infinite;
            margin: auto;
          }

          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }

          .books-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
            gap: 22px;
            margin-top: 30px;
          }

          .book-card {
            border: 1px solid #ddd;
            border-radius: 12px;
            padding: 18px;
            background: #fff;
            transition: transform 0.25s ease, box-shadow 0.25s ease;
            box-shadow: 0 2px 8px rgba(0,0,0,0.05);
          }

          .book-card:hover {
            transform: translateY(-6px);
            box-shadow: 0 4px 14px rgba(0,0,0,0.15);
          }
        `}
      </style>
    </div>
  );
}

export default BooksList;
