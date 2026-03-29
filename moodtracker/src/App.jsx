import React, { useState } from "react";

function App() {
  const [mood, setMood] = useState(" Neutral");

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Mood Tracker</h1>

      <h2>Your Mood: {mood}</h2>

      <button onClick={() => setMood(" Happy")} style={btnStyle}>
        <img
          src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f60a.png"
          alt="Happy"
          style={imgStyle}
        />
        Happy
      </button>

      <button onClick={() => setMood(" Sad")} style={btnStyle}>
        <img
          src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f622.png"
          alt="Sad"
          style={imgStyle}
        />
        Sad
      </button>

      <button onClick={() => setMood("Angry")} style={btnStyle}>
        <img
          src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f621.png"
          alt="Angry"
          style={imgStyle}
        />
        Angry
      </button>

      <button onClick={() => setMood("Sleepy")} style={btnStyle}>
        <img
          src="https://cdn.jsdelivr.net/gh/twitter/twemoji@14.0.2/assets/72x72/1f634.png"
          alt="Sleepy"
          style={imgStyle}
        />
        Sleepy
      </button>
    </div>
  );
}

// styles
const btnStyle = {
  margin: "10px",
  padding: "10px 15px",
  display: "inline-flex",
  alignItems: "center",
  gap: "8px",
  fontSize: "16px",
  cursor: "pointer",
  borderRadius: "8px",
  border: "1px solid #ccc",
};

const imgStyle = {
  width: "30px",
  height: "30px",
};

export default App;