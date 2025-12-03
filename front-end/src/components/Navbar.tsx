import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  function logout() {
    localStorage.removeItem("token");
    navigate("/login");
  }

  return (
    <nav style={{ padding: 10, background: "#eee", marginBottom: 20 }}>
      <Link to="/home" style={{ marginRight: 10 }}>Home</Link>
      <Link to="/pacientes" style={{ marginRight: 10 }}>Pacientes</Link>
      <Link to="/medicos" style={{ marginRight: 10 }}>Médicos</Link>
      <Link to="/consultas" style={{ marginRight: 10 }}>Consultas</Link>

      <button onClick={logout} style={{ float: "right" }}>
        Logout
      </button>
    </nav>
  );
}
