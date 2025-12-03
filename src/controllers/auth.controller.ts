import { Request, Response } from "express";
import UserService from "../services/user.service";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const JWT_SECRET = "segredo123";

class AuthController {
  async register(req: Request, res: Response) {
    try {
      const { name, email, password, role } = req.body;

      const exists = await UserService.findByEmail(email);
      if (exists) return res.status(400).json({ error: "Email já cadastrado" });

      const user = await UserService.create({ name, email, password, role });

      const { password: _, ...userNoPass } = user;
      return res.status(201).json(userNoPass);
    } catch (error: any) {
      console.error("REGISTER ERROR:", error);
      return res.status(500).json({ error: "Erro interno no registro" });
    }
  }

  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      const user = await UserService.findByEmail(email);
      if (!user)
        return res.status(400).json({ error: "Credenciais inválidas" });

      const valid = await bcrypt.compare(password, user.password);
      if (!valid)
        return res.status(400).json({ error: "Credenciais inválidas" });

      const token = jwt.sign({ id: user.id, role: user.role }, JWT_SECRET, {
        expiresIn: "8h",
      });

      return res.json({
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role,
        },
        token,
      });
    } catch (error) {
      console.error("LOGIN ERROR:", error);
      return res.status(500).json({ error: "Erro interno no login" });
    }
  }
}

export default new AuthController();
