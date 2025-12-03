import { Request, Response } from "express";
import UserService from "../services/user.service";

class UserController {
  async create(req: Request, res: Response) {
    try {
      const { name, email, password, role } = req.body;

      if (!name || !email || !password) {
        return res.status(400).json({ error: "name, email e password são obrigatórios" });
      }

      const user = await UserService.create({ name, email, password, role });

      return res.json(user);

    } catch (error) {
      console.error(" ERRO NO CREATE USER:", error);
      return res.status(500).json({ error: String(error) });
    }
  }

  async findAll(req: Request, res: Response) {
    try {
      const users = await UserService.findAll();
      return res.json(users);

    } catch (error) {
      console.error(" ERRO NO FINDALL USER:", error);
      return res.status(500).json({ error: String(error) });
    }
  }
}

export default new UserController();
