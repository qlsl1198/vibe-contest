import { z } from "zod";

export const courseCreateSchema = z.object({
  title: z.string().min(1, "제목을 입력하세요").max(200),
  description: z.string().max(5000).optional().default(""),
  audience: z.enum(["INSTRUCTOR", "LEARNER", "OPERATOR"]),
});

export const courseUpdateSchema = courseCreateSchema.partial();

export const lessonSchema = z.object({
  courseId: z.string().min(1, "코스 ID가 필요합니다"),
  title: z.string().min(1).max(200),
  content: z.string().max(100_000).optional().default(""),
  sortOrder: z.number().int().min(0).optional().default(0),
});

export const lessonUpdateSchema = z
  .object({
    title: z.string().min(1).max(200).optional(),
    content: z.string().max(100_000).optional(),
    sortOrder: z.number().int().min(0).optional(),
  })
  .refine((d) => d.title !== undefined || d.content !== undefined || d.sortOrder !== undefined, {
    message: "수정할 필드를 하나 이상 보내 주세요.",
  });

export const knowledgeSchema = z.object({
  courseId: z.string().min(1),
  title: z.string().min(1).max(200),
  body: z.string().min(1).max(50_000),
  sourceLabel: z.string().max(200).optional().default(""),
});

export const knowledgeUpdateSchema = z
  .object({
    title: z.string().min(1).max(200).optional(),
    body: z.string().min(1).max(50_000).optional(),
    sourceLabel: z.string().max(200).optional(),
  })
  .refine((d) => d.title !== undefined || d.body !== undefined || d.sourceLabel !== undefined, {
    message: "수정할 필드를 하나 이상 보내 주세요.",
  });
