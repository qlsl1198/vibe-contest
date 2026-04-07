import type { Course } from "@prisma/client";
import { courseCreateSchema, courseUpdateSchema } from "@/lib/validations/course";
import type { ICourseRepository } from "@/server/repositories/course.repository";

export class CourseService {
  constructor(private readonly courses: ICourseRepository) {}

  list(): Promise<Course[]> {
    return this.courses.findMany();
  }

  get(id: string) {
    return this.courses.findById(id);
  }

  async create(input: unknown) {
    const data = courseCreateSchema.parse(input);
    return this.courses.create({
      title: data.title,
      description: data.description ?? "",
      audience: data.audience,
    });
  }

  async update(id: string, input: unknown) {
    const data = courseUpdateSchema.parse(input);
    return this.courses.update(id, {
      ...(data.title !== undefined && { title: data.title }),
      ...(data.description !== undefined && { description: data.description }),
      ...(data.audience !== undefined && { audience: data.audience }),
    });
  }

  delete(id: string) {
    return this.courses.delete(id);
  }
}
