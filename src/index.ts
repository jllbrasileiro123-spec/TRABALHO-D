import express from "express";
import cors from "cors";

import pacienteRoutes from "./routes/paciente.routes";
import medicoRoutes from "./routes/medico.routes";
import authRoutes from "./routes/auth.routes";
const app = express();

app.use(cors());
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/pacientes", pacienteRoutes);
app.use("/medicos", medicoRoutes);

app.listen(3333, () => console.log("Server is running"));
