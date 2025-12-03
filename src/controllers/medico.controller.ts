import { Request, Response } from "express";
import MedicoService from "../services/medico.service";

class MedicoController {
  async findAll(req: Request, res: Response) {
    const medicos = await MedicoService.findAll();
    return res.json(medicos);
  }

  async findOne(req: Request, res: Response) {
    const id = Number(req.params.id);
    const medico = await MedicoService.findOne(id);

    if (!medico) {
      return res.status(404).json({ error: "Médico não encontrado" });
    }

    return res.json(medico);
  }

  async create(req: Request, res: Response) {
    const novo = await MedicoService.create(req.body);
    return res.status(201).json(novo);
  }

  async update(req: Request, res: Response) {
    const id = Number(req.params.id);
    const atualizado = await MedicoService.update(id, req.body);
    return res.json(atualizado);
  }

  async delete(req: Request, res: Response) {
    const id = Number(req.params.id);
    await MedicoService.delete(id);
    return res.json({ message: "Médico removido com sucesso" });
  }
}

export default new MedicoController();
