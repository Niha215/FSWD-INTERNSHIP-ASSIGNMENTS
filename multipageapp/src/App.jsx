import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

// Home Page
function Home() {
  return (
    <div>
      <h2>🏠 Home Page</h2>
      <p>Welcome to my React Multi-Page Application.</p>
      <p>This app demonstrates navigation using React Router.</p>
    </div>
  );
}

// About Page
function About() {
  return (
    <div>
      <h2>📄 About Page</h2>
      <p>This project is built using React and React Router.</p>
      <p>It shows how to create multiple pages in a single-page app.</p>
    </div>
  );
}

// Contact Page
function Contact() {
  return (
    <div>
      <h2>📞 Contact Page</h2>
      <p>Email: niharikabandari216@gmail.com</p>
      <p>Phone: 8217610060</p>
    </div>
  );
}

// Main App
function App() {
  return (
    <Router>
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Multi-Page App</h1>

        <nav style={{ marginBottom: "20px" }}>
          <Link to="/">Home</Link> |{" "}
          <Link to="/about">About</Link> |{" "}
          <Link to="/contact">Contact</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;