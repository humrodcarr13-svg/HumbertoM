const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" }
});

let evidencias = [];
let usuarios = {};

io.on("connection", (socket) => {
  console.log("Usuario conectado:", socket.id);

  // --- Evidencias ---
  socket.emit("historial", evidencias);

  socket.on("nueva-evidencia", (data) => {
    const nueva = { ...data, _id: Date.now().toString() };
    evidencias.unshift(nueva);
    io.emit("actualizar-evidencias", nueva);
  });

  socket.on("eliminar-evidencia", (id) => {
    evidencias = evidencias.filter(e => e._id !== id);
    io.emit("eliminar-evidencia", id);
  });

  socket.on("actualizar-evidencia", (data) => {
    evidencias = evidencias.map(e =>
      e._id === data._id ? data : e
    );
    io.emit("actualizar-evidencia", data);
  });

  // --- Chat ---
  socket.on("registrar-usuario", (nombre) => {
    usuarios[socket.id] = nombre;
    io.emit("usuarios-conectados", Object.values(usuarios));
    console.log(`${nombre} se ha conectado`);
  });

  socket.on("enviar-mensaje", (msg) => {
    const nuevo = {
      id: Date.now().toString(),
      usuario: usuarios[socket.id] || "Anónimo",
      texto: msg.texto
    };
    io.emit("recibir-mensaje", nuevo);
  });

  socket.on("disconnect", () => {
    const nombre = usuarios[socket.id];
    delete usuarios[socket.id];
    io.emit("usuarios-conectados", Object.values(usuarios));
    console.log(`${nombre || "Un usuario"} se ha desconectado`);
  });
});

server.listen(3000, () => {
  console.log("Servidor corriendo en puerto 3000");
});
