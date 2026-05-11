const Header = () => {
  return (
    <header style={{
      textAlign: "center",
      marginBottom: 30,
      padding: "20px 0",
      background: "linear-gradient(135deg, #c3ff00, #00C6FF)",
      color: "#fff",
      borderRadius: "12px",
      boxShadow: "0 4px 12px rgba(0,0,0,0.2)"
    }}>
      <h1 style={{
        fontSize: "2.5rem",
        margin: 0,
        fontWeight: "bold",
        letterSpacing: "1px"
      }}>
        📚 Gestor de Evidencias
      </h1>
      <p style={{
        margin: 0,
        fontSize: "1rem",
        opacity: 0.9
      }}>
        Administra tus evidencias y chatea en tiempo real
      </p>
    </header>
  );
};

export default Header;
