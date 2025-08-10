// src/components/RegistrarLibro.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";

export default function RegistrarLibro() {
  const navigate = useNavigate();
  const [sidebarVisible, setSidebarVisible] = useState(false);

  const [formData, setFormData] = useState({
    isbn: "",
    titulo: "",
    autor: "",
    editorial: "",
    estado: ""
  });

  const toggleSidebar = () => setSidebarVisible(!sidebarVisible);

  const handleChange = (e) => {
    setFormData({ 
      ...formData, 
      [e.target.name]: e.target.value 
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:5000/libros", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      if (!res.ok) throw new Error("Error registrando libro");

      alert("Libro registrado con éxito");
      navigate("/mostrarlibros");
    } 
    catch (err) {
      console.error(err);
      alert("Hubo un error al registrar el libro");
    }
  };

  return (
    <div>
      <div className="background-overlay"></div>
      <div className="contenido">
        <header>
          <h1>Sistema de Gestión Bibliotecaria</h1>
        </header>
        
                <div id="sidebarMenu" className={`sidebar-menu ${sidebarVisible ? 'active' : ''}`}>
                    <ul>
                        <li><a href="#"><i className="fas fa-home"></i><span>Inicio</span></a></li>
                        <li><a href="#"><i className="fas fa-plus-circle"></i><span>Registrar Libros</span></a></li>
                        <li><a href="#"><i className="fas fa-book-open"></i><span>Mostrar Libros</span></a></li>
                        <li><a href="/"><i className="fas fa-sign-out-alt"></i><span>Salir</span></a></li>
                    </ul>
                </div>

        <main>
          <div className="form-container">
            <h2>Registrar libro</h2>
            <form onSubmit={handleSubmit}>
              <label>ISBN</label>
              <input 
                type="text" 
                name="isbn" 
                value={formData.isbn} 
                onChange={handleChange} 
                required 
              />

              <label>Título</label>
              <input 
                type="text" 
                name="titulo" 
                value={formData.titulo} 
                onChange={handleChange} 
                required 
              />

              <label>Autor</label>
              <input 
                type="text" 
                name="autor" 
                value={formData.autor} 
                onChange={handleChange} 
                required 
              />

              <label>Editorial</label>
              <input 
                type="text" 
                name="editorial" 
                value={formData.editorial} 
                onChange={handleChange} 
                required 
              />

              <label>Estado</label>
              <select 
                name="estado" 
                value={formData.estado} 
                onChange={handleChange} 
                required
              >
                <option value="">Seleccionar</option>
                <option value="2">Prestado</option>
                <option value="1">Disponible</option>
                <option value="3">Ocupado</option>
              </select>

              <button type="submit">Registrar</button>
            </form>
          </div>
        </main>
      </div>
    </div>
  );
}
