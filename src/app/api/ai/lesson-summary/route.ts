import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { lessonSummaryRequestSchema } from "@/lib/validations/ai";
import { aiLessonSummaryService } from "@/server/container";

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const { courseId, lessonId } = lessonSummaryRequestSchema.parse(json);

    const lesson = await prisma.lesson.findUnique({
      where: { id: lessonId },
      include: { course: { select: { id: true, title: true } } },
    });

    if (!lesson || lesson.courseId !== courseId) {
      return NextResponse.json({ error: "레슨을 찾을 수 없습니다." }, { status: 404 });
    }

    const summary = await aiLessonSummaryService.summarize({
      courseTitle: lesson.course.title,
      lessonTitle: lesson.title,
      content: lesson.content,
    });

    return NextResponse.json({
      summary,
      modelConfigured: aiLessonSummaryService.isConfigured(),
    });
  } catch (e) {
    if (e instanceof z.ZodError) {
      return NextResponse.json({ error: "요청 형식이 올바르지 않습니다.", issues: e.issues }, { status: 400 });
    }
    console.error(e);
    return NextResponse.json({ error: "요약 생성에 실패했습니다." }, { status: 500 });
  }
}
