import { CourseRepository } from "@/server/repositories/course.repository";
import { LessonRepository } from "@/server/repositories/lesson.repository";
import { KnowledgeRepository } from "@/server/repositories/knowledge.repository";
import { CourseService } from "@/server/services/course.service";
import { LessonService } from "@/server/services/lesson.service";
import { KnowledgeService } from "@/server/services/knowledge.service";
import { AiTutorService, createOpenAI } from "@/server/services/ai-tutor.service";
import { AiLessonSummaryService } from "@/server/services/ai-lesson-summary.service";

const courseRepo = new CourseRepository();
const lessonRepo = new LessonRepository();
const knowledgeRepo = new KnowledgeRepository();

const openai = createOpenAI();

export const courseService = new CourseService(courseRepo);
export const lessonService = new LessonService(lessonRepo, courseRepo);
export const knowledgeService = new KnowledgeService(knowledgeRepo, courseRepo);
export const aiTutorService = new AiTutorService(openai);
export const aiLessonSummaryService = new AiLessonSummaryService(openai);
