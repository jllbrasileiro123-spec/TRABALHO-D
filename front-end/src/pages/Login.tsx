import { useState } from "react";
import api from "../services/api";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [erro, setErro] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  async function handleLogin(e: any) {
    e.preventDefault();

    if (!email || !password) {
      setErro("Preencha email e senha");
      return;
    }

    try {
      setLoading(true);
      setErro("");

      const res = await api.post("/auth/login", { email, password });

      localStorage.setItem("token", res.data.token);

      navigate("/home");
    } catch (err) {
      setErro("Email ou senha inválidos");
    } finally {
      setLoading(false);
    }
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
          padding: "18px 20px 22px",
          borderRadius: 15,
          background: "white",
          boxShadow: "0px 8px 20px rgba(0,0,0,0.12)",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: 15, color: "#4A4A4A" }}>
          Login
        </h2>

        {erro && (
          <p style={{ color: "red", textAlign: "center", marginBottom: 8 }}>
            {erro}
          </p>
        )}

        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setErro("");
            }}
            style={inputStyle}
          />

          <input
            type="password"
            placeholder="Senha"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setErro("");
            }}
            style={inputStyle}
          />

          <button type="submit" style={buttonStyle}>
            {loading ? "Entrando..." : "Entrar"}
          </button>
        </form>

        <p style={{ marginTop: 10, textAlign: "center" }}>
          Não tem conta?{" "}
          <span
            style={{
              color: "#6ECFF6",
              cursor: "pointer",
              fontWeight: "bold",
            }}
            onClick={() => navigate("/register")}
          >
            Criar conta
          </span>
        </p>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  marginBottom: 8,
  padding: 4,
  borderRadius: 10,
  border: "1px solid #ccc",
  outline: "none",
};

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
  marginTop: 5,
};
