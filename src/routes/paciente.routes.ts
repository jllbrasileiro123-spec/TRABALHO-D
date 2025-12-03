import { Router } from "express";
import PacienteController from "../controllers/paciente.controller";

const router = Router();

router.get("/", PacienteController.findAll);
router.get("/:id", PacienteController.findOne);
router.post("/", PacienteController.create);
router.put("/:id", PacienteController.update);
router.delete("/:id", PacienteController.delete);

export default router;
