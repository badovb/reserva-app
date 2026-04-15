import prisma from "../lib/prisma.js";

export type TrpcContext = {
  prisma: typeof prisma;
};

export function createContext(): TrpcContext {
  return { prisma };
}
