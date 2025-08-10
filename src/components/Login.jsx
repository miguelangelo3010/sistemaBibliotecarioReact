import React, { useState } from 'react';
import './Login.css';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [usuario, setUsuario] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [tipoUsuario, setTipoUsuario] = useState('');
  const navigate = useNavigate(); 

  const validarFormulario = async () => {
    try {
      const res = await fetch('http://localhost:5000/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ usuario, contrasena, tipo_usuario: tipoUsuario })
      });

      const data = await res.json();

      if (res.ok) {
        Swal.fire('Éxito', data.mensaje, 'success').then(() => {
          navigate('/mostrarlibros'); 
        });
      } else {
        Swal.fire('Error', data.mensaje, 'error');
      }
    } catch (error) {
      Swal.fire('Error', 'No se pudo conectar con el servidor', 'error');
    }
  };

  return (
    <div>
      <div className="background-overlay"></div>
      <div className="contenido">
        <header>
          <h1>Sistema de Gestión Bibliotecaria Institución Educativa X</h1>
        </header>

        <div id="sidebarMenu" className="sidebar-menu">
          {/* menú */}
        </div>

        <main>
          <div className="form-container">
            <h2>Inicia Sesión</h2>
            <form onSubmit={(e) => { e.preventDefault(); validarFormulario(); }}>
              <p className="login-link">
                ¿Aún no estás registrado? <br />
                <a href="registro.html">Regístrate</a>
              </p>

              <label htmlFor="nombre">Usuario</label>
              <input
                type="text"
                id="nombre"
                value={usuario}
                onChange={(e) => setUsuario(e.target.value)}
                placeholder="Ingrese su usuario"
              />

              <label htmlFor="password">Contraseña</label>
              <input
                type="password"
                id="password"
                value={contrasena}
                onChange={(e) => setContrasena(e.target.value)}
                placeholder="********"
              />

              <label htmlFor="tipo_usuario">¿Qué tipo de usuario es usted?</label>
              <select
                id="tipo_usuario"
                value={tipoUsuario}
                onChange={(e) => setTipoUsuario(e.target.value)}
                required
              >
                <option value="">Seleccione una opción</option>
                <option value="bibliotecario">Bibliotecario</option>
                <option value="estudiante">Estudiante</option>
              </select>

              <button type="submit">Iniciar Sesión</button>

              <p className="login-link">
                <a href="recuperarContraseña.html">He olvidado mi contraseña</a>
              </p>
            </form>
          </div>
        </main>

        <footer>
          <p>Leer es soñar con los ojos abiertos y descubrir mundos sin moverse del lugar.</p>
        </footer>
      </div>
    </div>
  );
}
