import prisma from "../db/prisma";

class PacienteService {
  async findAll() {
    return await prisma.paciente.findMany();
  }

  async findOne(id: number) {
    return await prisma.paciente.findUnique({
      where: { id },
    });
  }

  async create(data: {
    nome: string;
    cpf: string;
    telefone: string;
    email?: string;
    nascimento?: Date;
  }) {
    return await prisma.paciente.create({
      data,
    });
  }

  async update(id: number, data: any) {
    return await prisma.paciente.update({
      where: { id },
      data,
    });
  }

  async delete(id: number) {
    return await prisma.paciente.delete({
      where: { id },
    });
  }
}

export default new PacienteService();
