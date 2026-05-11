const EvidenceCard = ({ data, onDelete, onEdit }) => {
  return (
    <div style={{
      background: "#fff",
      padding: 15,
      marginBottom: 10,
      borderRadius: 10
    }}>
      <h3>{data.evidencia}</h3>
      <p><b>Alumno:</b> {data.estudiante}</p>
      <p><b>Tipo:</b> {data.tipo}</p>
      <p><b>Descripción:</b> {data.descripcion}</p>
      <p><b>Fecha:</b> {data.fecha}</p>
      <p><b>Calificación:</b> {data.calificacion}</p>
      <p><b>Estado:</b> {data.estado}</p>

      <button onClick={() => onEdit(data)}>Editar</button>
      <button onClick={() => onDelete(data._id)}>Eliminar</button>
    </div>
  );
};

export default EvidenceCard;