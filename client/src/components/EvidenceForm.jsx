import { useEffect, useState } from "react";

const initialState = {
  _id: null,
  estudiante: "",
  evidencia: "",
  tipo: "Reporte",
  descripcion: "",
  fecha: "",
  calificacion: "",
  estado: "Pendiente"
};

const EvidenceForm = ({ onAdd, onUpdate, editando }) => {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    if (editando) {
      setForm(editando);
    } else {
      setForm(initialState);
    }
  }, [editando]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form._id) {
      onUpdate(form);
    } else {
      onAdd(form);
    }

    setForm(initialState);
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        background: "#ffffff",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        padding: "25px",
        marginBottom: "30px",
        display: "flex",
        flexDirection: "column",
        gap: "15px"
      }}
    >
      <h2 style={{ margin: 0, color: "#1976d2", textAlign: "center" }}>
        ✏️ {form._id ? "Editar Evidencia" : "Nueva Evidencia"}
      </h2>

      <input
        type="text"
        name="estudiante"
        placeholder="👤 Nombre del estudiante"
        value={form.estudiante}
        onChange={handleChange}
        style={{
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #ccc"
        }}
      />

      <input
        type="text"
        name="evidencia"
        placeholder="📄 Nombre de la evidencia"
        value={form.evidencia}
        onChange={handleChange}
        style={{
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #ccc"
        }}
      />

      <select
        name="tipo"
        value={form.tipo}
        onChange={handleChange}
        style={{
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #ccc"
        }}
      >
        <option>Reporte</option>
        <option>Código</option>
        <option>Presentación</option>
        <option>Video</option>
        <option>Práctica</option>
      </select>

      <input
        type="date"
        name="fecha"
        value={form.fecha}
        onChange={handleChange}
        style={{
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #ccc"
        }}
      />

      <textarea
        name="descripcion"
        placeholder="📝 Descripción detallada"
        value={form.descripcion}
        onChange={handleChange}
        style={{
          minHeight: "100px",
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #ccc"
        }}
      />

      <input
        type="number"
        name="calificacion"
        placeholder="⭐ Calificación"
        value={form.calificacion}
        onChange={handleChange}
        style={{
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #ccc"
        }}
      />

      <select
        name="estado"
        value={form.estado}
        onChange={handleChange}
        style={{
          padding: "10px",
          borderRadius: "8px",
          border: "1px solid #ccc"
        }}
      >
        <option>Pendiente</option>
        <option>Revisada</option>
        <option>Corregida</option>
      </select>

      <button
        type="submit"
        style={{
          padding: "12px",
          background: form._id ? "#ff9800" : "#1976d2",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontWeight: "bold",
          transition: "background 0.3s"
        }}
      >
        {form._id ? "🔄 Actualizar Evidencia" : "➕ Agregar Evidencia"}
      </button>
    </form>
  );
};

export default EvidenceForm;
