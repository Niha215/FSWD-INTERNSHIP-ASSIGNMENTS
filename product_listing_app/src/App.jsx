import { useState } from "react";

function App() {
  const [filter, setFilter] = useState("All");

  const products = [
    {
      name: "iPhone 13",
      category: "Electronics",
      price: "₹60,000",
      image: "https://m.media-amazon.com/images/I/61-r9zOKBCL._SX679_.jpg"
    },
    {
      name: "Laptop",
      category: "Electronics",
      price: "₹80,000",
      image: "https://m.media-amazon.com/images/I/71jG+e7roXL._SX679_.jpg"
    },
    {
      name: "T-Shirt",
      category: "Clothing",
      price: "₹999",
      image: "https://m.media-amazon.com/images/I/71-3HjGNDUL._UY879_.jpg"
    },
    {
      name: "Shoes",
      category: "Clothing",
      price: "₹2,499",
      image: "https://m.media-amazon.com/images/I/61utX8kBDlL._UY695_.jpg"
    }
  ];

  const filteredProducts =
    filter === "All"
      ? products
      : products.filter((p) => p.category === filter);

  return (
    <div style={{ textAlign: "center", padding: "20px", background: "#f5f5f5" }}>
      <h1>🛒 Mini E-Commerce Store</h1>

      {/* Filter Buttons */}
      <div style={{ marginBottom: "20px" }}>
        <button style={btn} onClick={() => setFilter("All")}>All</button>
        <button style={btn} onClick={() => setFilter("Electronics")}>Electronics</button>
        <button style={btn} onClick={() => setFilter("Clothing")}>Clothing</button>
      </div>

      {/* Product Cards */}
      <div style={container}>
        {filteredProducts.map((p, index) => (
          <div key={index} style={card}>
            <img src={p.image} alt={p.name} style={image} />

            <h3>{p.name}</h3>
            <p>{p.category}</p>
            <p><b>{p.price}</b></p>

            <button style={cartBtn}>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// 🎨 Styles
const container = {
  display: "flex",
  flexWrap: "wrap",
  justifyContent: "center",
  gap: "20px"
};

const card = {
  width: "200px",
  background: "white",
  borderRadius: "10px",
  boxShadow: "0 0 10px rgba(0,0,0,0.2)",
  padding: "10px",
  transition: "0.3s"
};

const image = {
  width: "100%",
  borderRadius: "10px"
};

const btn = {
  margin: "5px",
  padding: "8px 12px",
  border: "none",
  background: "blue",
  color: "white",
  borderRadius: "5px",
  cursor: "pointer"
};

const cartBtn = {
  background: "green",
  color: "white",
  border: "none",
  padding: "8px",
  borderRadius: "5px",
  cursor: "pointer"
};

export default App;