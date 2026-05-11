import { useEffect, useState } from "react";
import io from "socket.io-client";

import Header from "./components/Header";
import EvidenceForm from "./components/EvidenceForm";
import EvidenceList from "./components/EvidenceList";

const socket = io("http://10.19.144.116:3000"); // ⚠️ IP del servidor

function App() {
  // --- Evidencias ---
  const [evidencias, setEvidencias] = useState([]);
  const [editando, setEditando] = useState(null);

  // --- Chat ---
  const [mensajes, setMensajes] = useState([]);
  const [texto, setTexto] = useState("");
  const [usuario, setUsuario] = useState("");
  const [usuariosConectados, setUsuariosConectados] = useState([]);

  useEffect(() => {
    // evidencias
    socket.on("historial", (data) => setEvidencias(data));
    socket.on("actualizar-evidencias", (data) => setEvidencias((prev) => [data, ...prev]));
    socket.on("eliminar-evidencia", (id) => setEvidencias((prev) => prev.filter((e) => e._id !== id)));
    socket.on("actualizar-evidencia", (data) => setEvidencias((prev) => prev.map((e) => e._id === data._id ? data : e)));

    // chat
    socket.on("recibir-mensaje", (msg) => setMensajes((prev) => [...prev, msg]));
    socket.on("usuarios-conectados", (lista) => setUsuariosConectados(lista));

    return () => {
      socket.off("historial");
      socket.off("actualizar-evidencias");
      socket.off("eliminar-evidencia");
      socket.off("actualizar-evidencia");
      socket.off("recibir-mensaje");
      socket.off("usuarios-conectados");
    };
  }, []);

  // evidencias
  const agregar = (data) => socket.emit("nueva-evidencia", data);
  const eliminar = (id) => socket.emit("eliminar-evidencia", id);
  const actualizar = (data) => { socket.emit("actualizar-evidencia", data); setEditando(null); };

  // chat
  const registrarUsuario = () => {
    if (usuario.trim() !== "") {
      socket.emit("registrar-usuario", usuario);
    }
  };

  const enviarMensaje = () => {
    if (texto.trim() !== "") {
      socket.emit("enviar-mensaje", { texto });
      setTexto("");
    }
  };

  return (
    <div style={{
      fontFamily: "Arial, sans-serif",
      background: "linear-gradient(135deg, #f0f4ff, #e6f7ff)",
      minHeight: "100vh",
      padding: "30px"
    }}>
      <Header />

      {/* Evidencias */}
      <div style={{
        background: "#fff",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        padding: "20px",
        marginBottom: "30px"
      }}>
        <h2 style={{ color: "#333", marginBottom: "15px" }}>Gestor de Evidencias</h2>
        <EvidenceForm onAdd={agregar} onUpdate={actualizar} editando={editando} />
        <EvidenceList evidencias={evidencias} onDelete={eliminar} onEdit={setEditando} />
      </div>

      {/* Chat */}
      <div style={{
        background: "#fff",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        padding: "20px"
      }}>
        <h2 style={{ color: "#333", marginBottom: "15px" }}>💬 Chat en tiempo real</h2>

        {/* Registro de usuario */}
        <div style={{ marginBottom: 15 }}>
          <input
            value={usuario}
            onChange={(e) => setUsuario(e.target.value)}
            placeholder="Tu nombre..."
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              marginRight: "10px"
            }}
          />
          <button
            onClick={registrarUsuario}
            style={{
              padding: "10px 20px",
              borderRadius: "8px",
              border: "none",
              background: "#007BFF",
              color: "#fff",
              cursor: "pointer"
            }}
          >
            Entrar al chat
          </button>
        </div>

        {/* Usuarios conectados */}
        <h3 style={{ marginBottom: "10px" }}>Usuarios conectados:</h3>
        <ul style={{ marginBottom: "15px" }}>
          {usuariosConectados.map((u, i) => (
            <li key={i} style={{ color: "#007BFF", fontWeight: "bold" }}>{u}</li>
          ))}
        </ul>

        {/* Mensajes */}
        <div style={{
          border: "1px solid #ccc",
          borderRadius: "8px",
          padding: "10px",
          height: "200px",
          overflowY: "scroll",
          marginBottom: "15px",
          background: "#f9f9f9"
        }}>
          {mensajes.map((m) => (
            <div key={m.id} style={{
              background: "#e6f7ff",
              padding: "8px 12px",
              borderRadius: "15px",
              margin: "5px 0",
              maxWidth: "70%"
            }}>
              <b style={{ color: "#007BFF" }}>{m.usuario}:</b> {m.texto}
            </div>
          ))}
        </div>

        {/* Enviar mensaje */}
        <div>
          <input
            value={texto}
            onChange={(e) => setTexto(e.target.value)}
            placeholder="Escribe un mensaje..."
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              marginRight: "10px",
              width: "70%"
            }}
          />
          <button
            onClick={enviarMensaje}
            style={{
              padding: "10px 20px",
              borderRadius: "8px",
              border: "none",
              background: "#28a745",
              color: "#fff",
              cursor: "pointer"
            }}
          >
            Enviar
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
