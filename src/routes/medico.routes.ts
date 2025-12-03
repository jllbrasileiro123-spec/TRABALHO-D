import { Router } from "express";
import MedicoController from "../controllers/medico.controller";

const router = Router();

router.get("/", MedicoController.findAll);
router.get("/:id", MedicoController.findOne);
router.post("/", MedicoController.create);
router.put("/:id", MedicoController.update);
router.delete("/:id", MedicoController.delete);

export default router;
