import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

export default function PacienteForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [nome, setNome] = useState("");
  const [telefone, setTelefone] = useState("");
  const [cpf, setCpf] = useState("");
  const [email, setEmail] = useState("");
  const [nascimento, setNascimento] = useState("");

  useEffect(() => {
    if (id) {
      api.get(`/pacientes/${id}`).then((res) => {
        const p = res.data;
        setNome(p.nome);
        setTelefone(p.telefone);
        setCpf(p.cpf);
        setEmail(p.email || "");
        setNascimento(p.nascimento?.slice(0, 10) || "");
      });
    }
  }, [id]);

  async function salvar(e: any) {
    e.preventDefault();

    const dados = {
      nome,
      telefone,
      cpf,
      email,
      nascimento: nascimento ? new Date(nascimento) : null,
    };

    if (id) {
      await api.put(`/pacientes/${id}`, dados);
    } else {
      await api.post("/pacientes", dados);
    }

    navigate("/pacientes");
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#ffffff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}
    >
      <div
        style={{
          width: 320,
          padding: "18px 20px 22px",
          borderRadius: 15,
          background: "white",
          boxShadow: "0px 8px 20px rgba(0,0,0,0.12)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: 15,
            color: "#4A4A4A",
          }}
        >
          {id ? "Editar Paciente" : "Novo Paciente"}
        </h2>

        <form onSubmit={salvar}>
          <input
            placeholder="Nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            style={inputStyle}
          />

          <input
            placeholder="Telefone"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            style={inputStyle}
          />

          <input
            placeholder="CPF"
            value={cpf}
            onChange={(e) => setCpf(e.target.value)}
            style={inputStyle}
          />

          <input
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={inputStyle}
          />

          <input
            type="date"
            value={nascimento}
            onChange={(e) => setNascimento(e.target.value)}
            style={inputStyle}
          />

          <button type="submit" style={buttonStyle}>
            {id ? "Salvar" : "Cadastrar"}
          </button>
        </form>
      </div>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  marginBottom: 10,
  padding: 8,
  borderRadius: 8,
  border: "1px solid #ccc",
  outline: "none",
  fontSize: 14,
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
