// src/components/MostrarLibros.jsx
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import libroImg from '../assets/libro.png';
import listIcon from '../assets/list.png';

export default function MostrarLibros() {
    const [sidebarVisible, setSidebarVisible] = useState(false);

    const [modalInfo, setModalInfo] = useState(false);
    const [modalEditar, setModalEditar] = useState(false);
    const [modalEliminar, setModalEliminar] = useState(false);

    const [libros, setLibros] = useState([]);

    const [libroParaInfo, setLibroParaInfo] = useState(null);
    const [libroParaEditar, setLibroParaEditar] = useState(null);
    const [libroParaEliminar, setLibroParaEliminar] = useState(null);

    const navigate = useNavigate();

    useEffect(() => {
        fetch("http://localhost:5000/libros")
            .then(res => res.json())
            .then(data => setLibros(data))
            .catch(err => console.error("Error cargando libros:", err));
    }, []);

    const toggleSidebar = () => setSidebarVisible(!sidebarVisible);

    // Abrir modal info
    const abrirModalInfo = (libro) => {
        setLibroParaInfo(libro);
        setModalInfo(true);
    };
    const cerrarModalInfo = () => {
        setModalInfo(false);
        setLibroParaInfo(null);
    };

    // Abrir modal editar
// Agrega este estado junto con los demás:
const [formEditar, setFormEditar] = useState({
    isbn: "",
    titulo: "",
    autor: "",
    editorial: "",
    estado: "Disponible"
});

// Modifica abrirModalEditar para precargar datos:
const abrirModalEditar = (libro) => {
  if (!libro) {
    console.error("No se pasó libro a abrirModalEditar");
    return;
  }
  setFormEditar({
    isbn: libro.isbn || "",
    titulo: libro.titulo || "",
    autor: libro.autor || "",
    editorial: libro.editorial || "",
    id_estado: libro.id_estado || 1
  });
  setLibroParaEditar(libro);
  setModalEditar(true);
};


    const cerrarModalEditar = () => {
        setModalEditar(false);
        setLibroParaEditar(null);
    };

// Función para manejar cambios de inputs:
const handleChangeEditar = (e) => {
    setFormEditar({ ...formEditar, [e.target.name]: e.target.value });
};

// Función para guardar cambios en el backend:
const guardarCambiosLibro = () => {
    fetch(`http://localhost:5000/libros/${libroParaEditar.id_libro}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            isbn: formEditar.isbn,
            titulo: formEditar.titulo,
            autor: formEditar.autor,
            editorial: formEditar.editorial,
            id_estado: Number(formEditar.id_estado) 
        })
    })
    .then(res => {
        if (!res.ok) throw new Error("Error al actualizar libro");
        return res.json();
    })
    .then(data => {
        console.log("Libro actualizado:", data);
        // Actualizar lista en estado local
        setLibros(prev => prev.map(lib => 
            lib.id_libro === data.id_libro ? data : lib
        ));
        cerrarModalEditar();
    })
    .catch(err => console.error(err));
};



    // Abrir modal eliminar
    const abrirModalEliminar = (libro) => {
        console.log("Abriendo modal eliminar para libro:", libro);
        setLibroParaEliminar(libro);
        setModalEliminar(true);
    };
    const cerrarModalEliminar = () => {
        setModalEliminar(false);
        setLibroParaEliminar(null);
    };

    // Eliminar libro
    const eliminarLibro = () => {
        if (!libroParaEliminar) return;

        fetch(`http://localhost:5000/libros/${libroParaEliminar.id_libro}`, {
            method: "DELETE",
        })
            .then(res => {
                if (!res.ok) throw new Error("Error eliminando libro");
                return res.json();
            })
            .then(() => {
                setLibros(libros.filter(l => l.id_libro !== libroParaEliminar.id_libro));
                cerrarModalEliminar();
            })
            .catch(err => console.error("Error:", err));
    };

    return (
        <div>
            <div className="background-overlay"></div>
            <div className="contenido">
                <header>
                    <button onClick={toggleSidebar} className="home-icon">
                        <img src={listIcon} alt="Inicio" />
                    </button>
                    <h1>Sistema de Gestión Bibliotecaria Institución Educativa X</h1>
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
                    <div className="contenedor-principal">
                        <h1>Libros Registrados</h1>
                        <div className="buscador">
                            <input type="text" placeholder="Buscar..." />
                            <button><i className="fas fa-search"></i></button>
                        </div>

                        <div className="libros-grid">
                            {libros.length > 0 ? (
                                libros.map((libro) => (
                                    <div key={libro.id_libro} className="libro-card">
                                        <h3>{libro.titulo}</h3>
                                        <img src={libroImg} alt="Libro" />
                                        <div className="acciones">
                                            <button
                                                className="btn-editar"
                                                onClick={() => abrirModalEditar(libro)}
                                            >
                                                Editar <i className="fas fa-pen"></i>
                                            </button>
                                            <button
                                                className="btn-eliminar"
                                                onClick={() => abrirModalEliminar(libro)}
                                            >
                                                Eliminar <i className="fas fa-trash"></i>
                                            </button>
                                            <button
                                                className="btn-ampliar"
                                                onClick={() => abrirModalInfo(libro)}
                                            >
                                                Info <i className="fas fa-expand-alt"></i>
                                            </button>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p>No hay libros registrados.</p>
                            )}
                        </div>

                        <button
                            className="btn-registrar"
                            onClick={() => navigate("/registrar")}
                        >
                            <span>Registrar Nuevo Libro</span>
                        </button>
                    </div>
                </main>

                <footer>
                    <p>Leer es soñar con los ojos abiertos y descubrir mundos sin moverse del lugar.</p>
                </footer>
            </div>

            {/* Modal Info */}
            {modalInfo && libroParaInfo && (
                <div className="modal" style={{ display: "flex" }}>
                    <div className="modal-contenido">
                        <h2>Información</h2>
                        <label>ISBN</label>
                        <input type="text" value={libroParaInfo.isbn} readOnly />

                        <label>TÍTULO</label>
                        <input type="text" value={libroParaInfo.titulo} readOnly />

                        <label>AUTOR</label>
                        <input type="text" value={libroParaInfo.autor} readOnly />

                        <label>EDITORIAL</label>
                        <input type="text" value={libroParaInfo.editorial} readOnly />

                        <label>ESTADO</label>
                        <select disabled>
                            <option>{libroParaInfo.estado}</option>
                        </select>

                        <button className="btn" onClick={cerrarModalInfo}>Cerrar</button>
                    </div>
                </div>
            )}

            {/* Modal Editar */}
{modalEditar && libroParaEditar && (
    <div className="modal" style={{ display: "flex" }}>
        <div className="modal-contenido">
            <h2>Editar Libro</h2>

            <label>ISBN</label>
            <input 
                type="text" 
                name="isbn"
                value={formEditar.isbn} 
                onChange={handleChangeEditar}
            />

            <label>TÍTULO</label>
            <input 
                type="text" 
                name="titulo"
                value={formEditar.titulo} 
                onChange={handleChangeEditar}
            />

            <label>AUTOR</label>
            <input 
                type="text" 
                name="autor"
                value={formEditar.autor} 
                onChange={handleChangeEditar}
            />

            <label>EDITORIAL</label>
            <input 
                type="text" 
                name="editorial"
                value={formEditar.editorial} 
                onChange={handleChangeEditar}
            />

            <label>ESTADO</label>
            <select 
                name="id_estado" 
                value={formEditar.id_estado} 
                onChange={handleChangeEditar}
            >
                <option value={1}>Disponible</option>
                <option value={2}>Prestado</option>
                <option value={3}>Dañado</option>
            </select>

            <div className="acciones">
                <button 
                    className="btn" 
                    onClick={guardarCambiosLibro}
                >
                    Guardar
                </button>
                <button 
                    className="btn" 
                    onClick={cerrarModalEditar}
                >
                    Cancelar
                </button>
            </div>
        </div>
    </div>
)}



            {/* Modal Eliminar */}
            {modalEliminar && (
                <div className="modal" style={{ display: "block", background: "rgba(0,0,0,0.5)" }}>
                    <div className="modal-contenido">
                        <h3>¿Estás seguro?</h3>
                        <p>¿Deseas eliminar el libro "{libroParaEliminar?.titulo}"?</p>
                        <div className="acciones">
                            <button onClick={eliminarLibro}>Sí, eliminar</button>
                            <button onClick={cerrarModalEliminar}>Cancelar</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
