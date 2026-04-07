import { z } from "zod";

export const lessonSummaryRequestSchema = z.object({
  courseId: z.string().min(1),
  lessonId: z.string().min(1),
});
