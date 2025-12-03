import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Consultas() {
  const navigate = useNavigate();
  const [consultas, setConsultas] = useState([]);

  async function carregar() {
    const res = await api.get("/consultas");
    setConsultas(res.data);
  }

  async function excluir(id: number) {
    if (!confirm("Deseja excluir esta consulta?")) return;
    await api.delete(`/consultas/${id}`);
    carregar();
  }

  useEffect(() => {
    carregar();
  }, []);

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
          width: "100%",
          maxWidth: 700,
          background: "white",
          padding: 25,
          borderRadius: 15,
          boxShadow: "0px 8px 20px rgba(0,0,0,0.12)",
        }}
      >
        <h2 style={{ color: "#4A4A4A", marginBottom: 20 }}>Consultas</h2>

        <button
          onClick={() => navigate("/consultas/novo")}
          style={{
            padding: "10px 15px",
            background: "#6ECFF6",
            border: "none",
            borderRadius: 6,
            color: "white",
            fontWeight: "bold",
            cursor: "pointer",
            marginBottom: 15,
          }}
        >
          Nova Consulta
        </button>

        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            borderRadius: 8,
            overflow: "hidden",
            fontSize: 14,
          }}
        >
          <thead>
            <tr style={{ background: "#E8F8FF" }}>
              <th style={thStyle}>ID</th>
              <th style={thStyle}>Paciente</th>
              <th style={thStyle}>Médico</th>
              <th style={thStyle}>Observação</th>
              <th style={thStyle}>Data</th>
              <th style={thStyle}>Ações</th>
            </tr>
          </thead>

          <tbody>
            {consultas.map((c: any, index: number) => (
              <tr
                key={c.id}
                style={{
                  background: index % 2 === 0 ? "#ffffff" : "#F6FCFF",
                }}
              >
                <td style={tdStyle}>{c.id}</td>
                <td style={tdStyle}>{c.pacienteId}</td>
                <td style={tdStyle}>{c.medicoId}</td>
                <td style={tdStyle}>{c.observacao}</td>
                <td style={tdStyle}>{new Date(c.data).toLocaleString()}</td>

                <td style={tdStyle}>
                  <button
                    onClick={() => navigate(`/consultas/${c.id}`)}
                    style={{
                      padding: "6px 10px",
                      background: "#6ECFF6",
                      border: "none",
                      borderRadius: 6,
                      color: "white",
                      cursor: "pointer",
                      fontSize: 13,
                    }}
                  >
                    Editar
                  </button>

                  <button
                    onClick={() => excluir(c.id)}
                    style={{
                      padding: "6px 10px",
                      background: "#FF6B6B",
                      border: "none",
                      borderRadius: 6,
                      color: "white",
                      cursor: "pointer",
                      marginLeft: 10,
                      fontSize: 13,
                    }}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const thStyle = {
  padding: 12,
  textAlign: "left" as const,
  color: "#333",
  fontWeight: "bold",
  borderBottom: "1px solid #ddd",
};

const tdStyle = {
  padding: 10,
  borderBottom: "1px solid #eee",
  color: "#333",
};
