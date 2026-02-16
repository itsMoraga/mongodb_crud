require('dotenv').config();
const express = require('express');
const app = express();
const port = process.env.PORT || 3000;
const connectDB = require('./src/infrastructure/database');
const personaRoutes = require('./src/app/routes/personaRoutes');

// Conectar a la base de datos
connectDB();

// Middleware para parsear JSON
app.use(express.json());

// Servir archivos estáticos del frontend
app.use(express.static('public'));

// Rutas
app.use('/api', personaRoutes);

// Redirigir la ruta principal '/' al index.html
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// Iniciar el servidor
app.listen(port, () => {
    console.log(`Servidor corriendo en http://localhost:${port}`);
});

