import { Request, Response } from "express";
import PacienteService from "../services/paciente.service";

class PacienteController {
  async findAll(req: Request, res: Response) {
    const pac = await PacienteService.findAll();
    return res.json(pac);
  }

  async findOne(req: Request, res: Response) {
    const id = Number(req.params.id);
    const pac = await PacienteService.findOne(id);

    if (!pac) {
      return res.status(404).json({ error: "Paciente não encontrado" });
    }

    return res.json(pac);
  }

  async create(req: Request, res: Response) {
    const data = req.body;
    const novo = await PacienteService.create(data);
    return res.status(201).json(novo);
  }

  async update(req: Request, res: Response) {
    const id = Number(req.params.id);
    const data = req.body;

    const atualizado = await PacienteService.update(id, data);
    return res.json(atualizado);
  }

  async delete(req: Request, res: Response) {
    const id = Number(req.params.id);

    await PacienteService.delete(id);
    return res.json({ message: "Paciente removido com sucesso" });
  }
}

export default new PacienteController();
