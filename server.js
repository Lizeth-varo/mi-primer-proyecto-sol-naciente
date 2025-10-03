const express = require('express');
const app = express();
const port = 3000;

// Middleware para parsear JSON
app.use(express.json());

// Ruta para recibir los datos del formulario
app.post('/contacto', (req, res) => {
  const { nombre, email, telefono, mensaje } = req.body;

  // Aquí puedes validar o guardar los datos, por ahora solo enviamos respuesta
  console.log('Datos recibidos:', req.body);

  // Respondemos con un mensaje de éxito
  res.json({ mensaje: 'Formulario recibido correctamente. ¡Gracias!' });
});

// Iniciar servidor
app.listen(port, () => {
  console.log(`Servidor funcionando en http://localhost:${port}`);
});
// Servir archivos estáticos (como index.html, validacion.js, etc.)
app.use(express.static('public'));