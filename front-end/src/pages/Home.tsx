import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  function sair() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <div
      style={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#ffffff",
      }}
    >
      <div
        style={{
          width: 300,
          padding: "18px 20px 25px",
          borderRadius: 15,
          background: "white",
          boxShadow: "0px 8px 20px rgba(0,0,0,0.12)",
          textAlign: "center",
        }}
      >
        <h2 style={{ marginBottom: 20, color: "#4A4A4A" }}>
          Bem-vindo ao Sistema Médico
        </h2>

        <button onClick={() => navigate("/pacientes")} style={buttonStyle}>
          Gerenciar Pacientes
        </button>

        <button onClick={() => navigate("/consultas")} style={buttonStyle}>
          Gerenciar Consultas
        </button>

        <button
          onClick={sair}
          style={{ ...buttonStyle, background: "#FF6B6B", marginBottom: 0 }}
        >
          Sair
        </button>
      </div>
    </div>
  );
}

const buttonStyle = {
  width: "100%",
  padding: 10,
  background: "#6ECFF6",
  border: "none",
  borderRadius: 6,
  cursor: "pointer",
  color: "white",
  fontWeight: "bold",
  fontSize: 15,
  marginBottom: 10,
};
