import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import MostrarLibros from "./components/MostrarLibros";
import RegistrarLibro from "./components/RegistrarLibro";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/mostrarlibros" element={<MostrarLibros />} />
        <Route path="/registrar" element={<RegistrarLibro />} />
      </Routes>
    </Router>
  );
}
