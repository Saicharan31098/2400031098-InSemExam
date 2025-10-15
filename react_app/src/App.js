import React from "react";
import { Routes, Route, NavLink } from "react-router-dom";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import Contact from "./pages/Contact";
import "./App.css";

function App() {
  return (
    <div>
      <nav className="navbar">
        <h1 className="logo">React Router App</h1>
        <div className="nav-links">
          <NavLink to="/" className="link">Home</NavLink>
          <NavLink to="/courses" className="link">Courses</NavLink>
          <NavLink to="/contact" className="link">Contact</NavLink>
        </div>
      </nav>

      <div className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
