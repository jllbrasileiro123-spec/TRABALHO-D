import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";

import Pacientes from "./pages/Pacientes";
import PacienteForm from "./pages/PacienteForm";

import Consultas from "./pages/Consultas";
import ConsultaForm from "./pages/ConsultaForm";

// ❗ CORREÇÃO AQUI (antes estava ./pages/Medico)
import Medicos from "./pages/Medico";
import MedicoForm from "./pages/MedicoForm";

function ProtectedRoute({ children }: any) {
  const token = localStorage.getItem("token");
  if (!token) return <Navigate to="/login" />;
  return children;
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />

        <Route
          path="/pacientes"
          element={
            <ProtectedRoute>
              <Pacientes />
            </ProtectedRoute>
          }
        />

        <Route
          path="/pacientes/novo"
          element={
            <ProtectedRoute>
              <PacienteForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/pacientes/:id"
          element={
            <ProtectedRoute>
              <PacienteForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/medicos"
          element={
            <ProtectedRoute>
              <Medicos />
            </ProtectedRoute>
          }
        />

        <Route
          path="/medicos/novo"
          element={
            <ProtectedRoute>
              <MedicoForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/medicos/:id"
          element={
            <ProtectedRoute>
              <MedicoForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/consultas"
          element={
            <ProtectedRoute>
              <Consultas />
            </ProtectedRoute>
          }
        />

        <Route
          path="/consultas/novo"
          element={
            <ProtectedRoute>
              <ConsultaForm />
            </ProtectedRoute>
          }
        />

        <Route
          path="/consultas/:id"
          element={
            <ProtectedRoute>
              <ConsultaForm />
            </ProtectedRoute>
          }
        />

        {/* ROTA PADRÃO */}
        <Route path="*" element={<Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}
