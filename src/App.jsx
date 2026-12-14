import React from "react";
import "./App.css";

function App() {
  return (
    <div className="landing-page">
      <div className="landing-content">
        <h1>Paradise Nursery 🌿</h1>

        <p>
          Bring Nature Home! Discover beautiful indoor plants
          and transform your living space into a green paradise.
        </p>

        <button
          className="get-started-btn"
          onClick={() => {
            alert("Welcome to Paradise Nursery!");
          }}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}

export default App;
