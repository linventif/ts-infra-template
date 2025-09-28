import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();


export default prisma;

export async function gracefulShutdownPrisma() {
  await prisma.$disconnect();
}
