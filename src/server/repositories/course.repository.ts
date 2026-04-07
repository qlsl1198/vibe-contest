import type { Course, Prisma } from "@prisma/client";
import { prisma } from "@/lib/prisma";

export interface ICourseRepository {
  findMany(orderBy?: Prisma.CourseOrderByWithRelationInput): Promise<Course[]>;
  findById(id: string): Promise<Course | null>;
  create(data: Prisma.CourseCreateInput): Promise<Course>;
  update(id: string, data: Prisma.CourseUpdateInput): Promise<Course>;
  delete(id: string): Promise<Course>;
}

export class CourseRepository implements ICourseRepository {
  findMany(orderBy: Prisma.CourseOrderByWithRelationInput = { updatedAt: "desc" }) {
    return prisma.course.findMany({ orderBy });
  }

  findById(id: string) {
    return prisma.course.findUnique({ where: { id } });
  }

  create(data: Prisma.CourseCreateInput) {
    return prisma.course.create({ data });
  }

  update(id: string, data: Prisma.CourseUpdateInput) {
    return prisma.course.update({ where: { id }, data });
  }

  delete(id: string) {
    return prisma.course.delete({ where: { id } });
  }
}
