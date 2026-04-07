import { knowledgeSchema, knowledgeUpdateSchema } from "@/lib/validations/course";
import type { IKnowledgeRepository } from "@/server/repositories/knowledge.repository";
import type { ICourseRepository } from "@/server/repositories/course.repository";

export class KnowledgeService {
  constructor(
    private readonly knowledge: IKnowledgeRepository,
    private readonly courses: ICourseRepository,
  ) {}

  async listForCourse(courseId: string) {
    const course = await this.courses.findById(courseId);
    if (!course) return null;
    const rows = await this.knowledge.findByCourseId(courseId);
    return { course, chunks: rows };
  }

  async create(input: unknown) {
    const data = knowledgeSchema.parse(input);
    const course = await this.courses.findById(data.courseId);
    if (!course) throw new Error("코스를 찾을 수 없습니다.");
    return this.knowledge.create({
      course: { connect: { id: data.courseId } },
      title: data.title,
      body: data.body,
      sourceLabel: data.sourceLabel ?? "",
    });
  }

  async update(id: string, input: unknown) {
    const data = knowledgeUpdateSchema.parse(input);
    const row = await this.knowledge.findById(id);
    if (!row) throw new Error("지식 조각을 찾을 수 없습니다.");
    return this.knowledge.update(id, {
      ...(data.title !== undefined && { title: data.title }),
      ...(data.body !== undefined && { body: data.body }),
      ...(data.sourceLabel !== undefined && { sourceLabel: data.sourceLabel }),
    });
  }

  async delete(id: string) {
    return this.knowledge.delete(id);
  }
}
