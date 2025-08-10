const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Conexión a MySQL
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'root',
  database: 'biblioteca_db'
});

db.connect((err) => {
  if (err) {
    console.error('Error de conexión:', err);
    return;
  }
  console.log('Conectado a la base de datos MySQL');
});

// Ruta para validar login
app.post('/login', (req, res) => {
  const { usuario, contrasena, tipo_usuario } = req.body;

  if (!usuario || !contrasena || !tipo_usuario) {
    return res.status(400).json({ mensaje: 'Faltan datos' });
  }

  // Consulta base para buscar al usuario
  let query = `
    SELECT p.id_persona, p.nombre_completo, p.correo_electronico, p.contrasena
    FROM persona p
    INNER JOIN ${tipo_usuario} t ON p.id_persona = t.id_persona
    WHERE p.correo_electronico = ? AND p.contrasena = ?;
  `;

  db.query(query, [usuario, contrasena], (err, results) => {
    if (err) {
      console.error('Error en consulta:', err);
      return res.status(500).json({ mensaje: 'Error interno del servidor' });
    }

    if (results.length > 0) {
      res.json({ mensaje: 'Login exitoso', usuario: results[0] });
    } else {
      res.status(401).json({ mensaje: 'Usuario o contraseña incorrectos' });
    }
  });
});



app.get('/libros', (req, res) => {
  const query = 'SELECT * FROM libro';

  db.query(query, (err, results) => {
    if (err) {
      console.error('Error en la consulta:', err);
      return res.status(500).json({ mensaje: 'Error interno del servidor' });
    }
    res.json(results);
  });
});

// Ruta para eliminar un libro por ID
app.delete('/libros/:id', (req, res) => {
  const { id } = req.params;

  const query = 'DELETE FROM libro WHERE id_libro = ?';

  db.query(query, [id], (err, results) => {
    if (err) {
      console.error('Error al eliminar libro:', err);
      return res.status(500).json({ mensaje: 'Error interno del servidor' });
    }

    if (results.affectedRows === 0) {
      return res.status(404).json({ mensaje: 'Libro no encontrado' });
    }

    res.json({ mensaje: 'Libro eliminado correctamente' });
  });
});

// Ruta POST para registrar libro
app.post("/libros", (req, res) => {
  const { isbn, titulo, autor, editorial, estado } = req.body;

  if (!isbn || !titulo || !autor || !editorial || !estado) {
    return res.status(400).json({ error: "Todos los campos son obligatorios" });
  }

  const query = "INSERT INTO libro (isbn, titulo, autor, editorial, id_estado) VALUES (?, ?, ?, ?, ?)";
  db.query(query, [isbn, titulo, autor, editorial, estado], (err, result) => {
    if (err) {
      console.error("Error al insertar libro:", err);
      return res.status(500).json({ error: "Error al registrar el libro" });
    }
    res.json({ message: "Libro registrado con éxito", id: result.insertId });
  });
});

// Ruta para actualizar un libro
app.put("/libros/:id", (req, res) => {
  const { id } = req.params;
  const { isbn, titulo, autor, editorial, id_estado } = req.body;

  if (!isbn || !titulo || !autor || !editorial || !id_estado) {
    return res.status(400).json({ error: "Todos los campos son obligatorios" });
  }

  const query = `
    UPDATE libro
    SET isbn = ?, titulo = ?, autor = ?, editorial = ?, id_estado = ?
    WHERE id_libro = ?
  `;

  db.query(query, [isbn, titulo, autor, editorial, id_estado, id], (err, result) => {
    if (err) {
      console.error("Error al actualizar libro:", err);
      return res.status(500).json({ error: "Error al actualizar el libro" });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Libro no encontrado" });
    }

    res.json({
      id_libro: id,
      isbn,
      titulo,
      autor,
      editorial,
      id_estado
    });
  });
});

// Servidor escuchando
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Servidor backend en puerto ${PORT}`);
});
