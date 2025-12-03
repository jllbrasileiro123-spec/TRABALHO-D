import { Request, Response } from "express";
import ConsultaService from "../services/consulta.service";

class ConsultaController {
  async findAll(req: Request, res: Response) {
    const consultas = await ConsultaService.findAll();
    return res.json(consultas);
  }

  async findOne(req: Request, res: Response) {
    const id = Number(req.params.id);
    const consulta = await ConsultaService.findOne(id);

    if (!consulta) {
      return res.status(404).json({ error: "Consulta não encontrada" });
    }

    return res.json(consulta);
  }

  async create(req: Request, res: Response) {
    const data = req.body;

    const novaConsulta = await ConsultaService.create(data);
    return res.status(201).json(novaConsulta);
  }

  async update(req: Request, res: Response) {
    const id = Number(req.params.id);
    const data = req.body;

    const atualizada = await ConsultaService.update(id, data);
    return res.json(atualizada);
  }

  async delete(req: Request, res: Response) {
    const id = Number(req.params.id);

    await ConsultaService.delete(id);
    return res.json({ message: "Consulta removida com sucesso" });
  }
}

export default new ConsultaController();
