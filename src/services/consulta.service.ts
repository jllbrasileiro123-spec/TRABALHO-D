import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

class ConsultaService {
  async create(data: any) {
    return await prisma.consulta.create({
      data,
    });
  }

  async findAll() {
    return await prisma.consulta.findMany();
  }

  async findOne(id: number) {
    return await prisma.consulta.findUnique({
      where: { id },
    });
  }

  async update(id: number, data: any) {
    return await prisma.consulta.update({
      where: { id },
      data,
    });
  }

  async delete(id: number) {
    return await prisma.consulta.delete({
      where: { id },
    });
  }
}

export default new ConsultaService();
