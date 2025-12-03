import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";

export default function Medicos() {
  const navigate = useNavigate();
  const [medicos, setMedicos] = useState([]);

  async function carregar() {
    const res = await api.get("/medicos");
    setMedicos(res.data);
  }

  async function excluir(id: number) {
    if (!confirm("Deseja excluir este médico?")) return;
    await api.delete(`/medicos/${id}`);
  }

  useEffect(() => {
    carregar();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>Médicos</h2>

      <button
        onClick={() => navigate("/medicos/novo")}
        style={{ marginBottom: 20 }}
      >
        Novo Médico
      </button>

      <table border={1} width="100%" cellPadding={8}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>CRM</th>
            <th>Especialidade</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {medicos.map((m: any) => (
            <tr key={m.id}>
              <td>{m.id}</td>
              <td>{m.nome}</td>
              <td>{m.crm}</td>

              <td>
                <button onClick={() => navigate(`/medicos/${m.id}`)}>
                  Editar
                </button>

                <button
                  onClick={() => excluir(m.id)}
                  style={{ marginLeft: 10, color: "red" }}
                >
                  Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
