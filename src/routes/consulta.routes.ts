import { Router } from "express";
import ConsultaController from "../controllers/consulta.controller";

const router = Router();

router.post("/consulta", ConsultaController.create);
router.get("/consulta", ConsultaController.findAll);
router.get("/consulta/:id", ConsultaController.findOne);
router.put("/consulta/:id", ConsultaController.update);
router.delete("/consulta/:id", ConsultaController.delete);

export default router;
