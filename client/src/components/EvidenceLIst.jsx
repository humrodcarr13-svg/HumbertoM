import EvidenceCard from "./EvidenceCard";

const EvidenceList = ({ evidencias, onDelete, onEdit }) => {
  return (
    <div style={{
      marginTop: "20px",
      padding: "10px",
      background: "#f9f9f9",
      borderRadius: "12px",
      boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
    }}>
      <h2 style={{
        textAlign: "center",
        color: "#333",
        marginBottom: "15px",
        fontWeight: "bold"
      }}>
        📂 Lista de Evidencias
      </h2>

      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
        gap: "15px"
      }}>
        {evidencias.length === 0 ? (
          <p style={{ textAlign: "center", color: "#777" }}>
            No hay evidencias registradas todavía.
          </p>
        ) : (
          evidencias.map(ev => (
            <EvidenceCard
              key={ev._id}
              data={ev}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default EvidenceList;
