import { lessonSchema, lessonUpdateSchema } from "@/lib/validations/course";
import type { ILessonRepository } from "@/server/repositories/lesson.repository";
import type { ICourseRepository } from "@/server/repositories/course.repository";

export class LessonService {
  constructor(
    private readonly lessons: ILessonRepository,
    private readonly courses: ICourseRepository,
  ) {}

  async listForCourse(courseId: string) {
    const course = await this.courses.findById(courseId);
    if (!course) return null;
    const rows = await this.lessons.findByCourseId(courseId);
    return { course, lessons: rows };
  }

  async create(input: unknown) {
    const data = lessonSchema.parse(input);
    const course = await this.courses.findById(data.courseId);
    if (!course) throw new Error("코스를 찾을 수 없습니다.");
    return this.lessons.create({
      course: { connect: { id: data.courseId } },
      title: data.title,
      content: data.content ?? "",
      sortOrder: data.sortOrder ?? 0,
    });
  }

  async update(id: string, input: unknown) {
    const data = lessonUpdateSchema.parse(input);
    return this.lessons.update(id, {
      ...(data.title !== undefined && { title: data.title }),
      ...(data.content !== undefined && { content: data.content }),
      ...(data.sortOrder !== undefined && { sortOrder: data.sortOrder }),
    });
  }

  async delete(id: string) {
    return this.lessons.delete(id);
  }
}
