import { NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { aiTutorService } from "@/server/container";

const chatSchema = z.object({
  courseId: z.string().min(1),
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().min(1).max(20000),
      }),
    )
    .min(1)
    .max(30),
});

export async function POST(req: Request) {
  try {
    const json = await req.json();
    const { courseId, messages } = chatSchema.parse(json);

    const course = await prisma.course.findUnique({ where: { id: courseId } });
    if (!course) {
      return NextResponse.json({ error: "코스를 찾을 수 없습니다." }, { status: 404 });
    }

    const chunks = await prisma.knowledgeChunk.findMany({
      where: { courseId },
      orderBy: { createdAt: "desc" },
      take: 24,
    });

    const reply = await aiTutorService.reply({
      courseTitle: course.title,
      chunks,
      messages,
    });

    return NextResponse.json({ reply, modelConfigured: aiTutorService.isConfigured() });
  } catch (e) {
    if (e instanceof z.ZodError) {
      return NextResponse.json({ error: "요청 형식이 올바르지 않습니다.", issues: e.issues }, { status: 400 });
    }
    console.error(e);
    return NextResponse.json({ error: "AI 응답 생성에 실패했습니다." }, { status: 500 });
  }
}
