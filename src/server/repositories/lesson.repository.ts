import type { Lesson, Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export interface ILessonRepository {
  findByCourseId(courseId: string): Promise<Lesson[]>;
  findById(id: string): Promise<Lesson | null>;
  create(data: Prisma.LessonCreateInput): Promise<Lesson>;
  update(id: string, data: Prisma.LessonUpdateInput): Promise<Lesson>;
  delete(id: string): Promise<Lesson>;
}

export class LessonRepository implements ILessonRepository {
  findByCourseId(courseId: string) {
    return prisma.lesson.findMany({
      where: { courseId },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    });
  }

  findById(id: string) {
    return prisma.lesson.findUnique({ where: { id } });
  }

  create(data: Prisma.LessonCreateInput) {
    return prisma.lesson.create({ data });
  }

  update(id: string, data: Prisma.LessonUpdateInput) {
    return prisma.lesson.update({ where: { id }, data });
  }

  delete(id: string) {
    return prisma.lesson.delete({ where: { id } });
  }
}
