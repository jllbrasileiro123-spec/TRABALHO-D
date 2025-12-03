import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";

export default function ConsultaForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [pacienteId, setPacienteId] = useState("");
  const [medicoId, setMedicoId] = useState("");
  const [observacao, setObservacao] = useState("");
  const [data, setData] = useState("");

  useEffect(() => {
    if (id) {
      api.get(`/consultas/${id}`).then((res) => {
        const c = res.data;

        setPacienteId(c.pacienteId);
        setMedicoId(c.medicoId);
        setObservacao(c.observacao || "");
        setData(c.data ? c.data.slice(0, 16) : "");
      });
    }
  }, [id]);

  async function salvar(e: any) {
    e.preventDefault();

    const dados = {
      pacienteId: Number(pacienteId),
      medicoId: Number(medicoId),
      observacao,
      data: new Date(data),
    };

    if (id) {
      await api.put(`/consultas/${id}`, dados);
    } else {
      await api.post("/consultas", dados);
    }

    navigate("/consultas");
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
          padding: 20,
          borderRadius: 15,
          background: "white",
          boxShadow: "0px 8px 20px rgba(0,0,0,0.12)",
        }}
      >
        <h2 style={{ marginBottom: 20, color: "#4A4A4A", textAlign: "center" }}>
          {id ? "Editar Consulta" : "Nova Consulta"}
        </h2>

        <form onSubmit={salvar}>
          <input
            type="number"
            placeholder="ID do Paciente"
            value={pacienteId}
            onChange={(e) => setPacienteId(e.target.value)}
            style={inputStyle}
          />

          <input
            type="number"
            placeholder="ID do Médico"
            value={medicoId}
            onChange={(e) => setMedicoId(e.target.value)}
            style={inputStyle}
          />

          <textarea
            placeholder="Observação"
            value={observacao}
            onChange={(e) => setObservacao(e.target.value)}
            style={{ ...inputStyle, height: 70 }}
          />

          <input
            type="datetime-local"
            value={data}
            onChange={(e) => setData(e.target.value)}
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
  padding: 10,
  borderRadius: 6,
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
};
