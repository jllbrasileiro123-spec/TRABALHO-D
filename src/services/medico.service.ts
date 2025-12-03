import prisma from "../db/prisma";

class PacienteService {
  async findAll() {
    return prisma.paciente.findMany();
  }

  async findOne(id: number) {
    return prisma.paciente.findUnique({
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
    return prisma.paciente.create({
      data,
    });
  }

  async update(id: number, data: any) {
    return prisma.paciente.update({
      where: { id },
      data,
    });
  }

  async delete(id: number) {
    return prisma.paciente.delete({
      where: { id },
    });
  }
}

export default new PacienteService();
