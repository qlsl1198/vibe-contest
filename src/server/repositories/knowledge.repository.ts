import type { KnowledgeChunk, Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export interface IKnowledgeRepository {
  findByCourseId(courseId: string): Promise<KnowledgeChunk[]>;
  findById(id: string): Promise<KnowledgeChunk | null>;
  create(data: Prisma.KnowledgeChunkCreateInput): Promise<KnowledgeChunk>;
  update(id: string, data: Prisma.KnowledgeChunkUpdateInput): Promise<KnowledgeChunk>;
  delete(id: string): Promise<KnowledgeChunk>;
}

export class KnowledgeRepository implements IKnowledgeRepository {
  findByCourseId(courseId: string) {
    return prisma.knowledgeChunk.findMany({
      where: { courseId },
      orderBy: { createdAt: "desc" },
    });
  }

  findById(id: string) {
    return prisma.knowledgeChunk.findUnique({ where: { id } });
  }

  create(data: Prisma.KnowledgeChunkCreateInput) {
    return prisma.knowledgeChunk.create({ data });
  }

  update(id: string, data: Prisma.KnowledgeChunkUpdateInput) {
    return prisma.knowledgeChunk.update({ where: { id }, data });
  }

  delete(id: string) {
    return prisma.knowledgeChunk.delete({ where: { id } });
  }
}
