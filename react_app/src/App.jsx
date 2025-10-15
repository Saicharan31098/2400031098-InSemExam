import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Home from "./components/home.jsx";
import Courses from "./components/courses.jsx";
import Contact from "./components/contact.jsx";


function App() {
  return (
    <Router>
      <div>
        <nav style={{ background: '#ddd', padding: '10px' }}>
          <Link to="/" style={{ marginRight: '10px' }}>Home</Link>
          <Link to="/courses" style={{ marginRight: '10px' }}>Courses</Link>
          <Link to="/contact">Contact</Link>
        </nav>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
