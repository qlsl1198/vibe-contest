import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

type Params = { params: Promise<{ id: string }> };

export async function GET(_: Request, { params }: Params) {
  const { id } = await params;
  const course = await prisma.course.findUnique({
    where: { id },
    include: {
      lessons: { orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] },
      knowledge: { orderBy: { createdAt: "desc" } },
    },
  });

  if (!course) {
    return NextResponse.json({ error: "코스를 찾을 수 없습니다." }, { status: 404 });
  }

  const payload = {
    exportedAt: new Date().toISOString(),
    app: "EduPulse",
    version: 1,
    course: {
      id: course.id,
      title: course.title,
      description: course.description,
      audience: course.audience,
      updatedAt: course.updatedAt.toISOString(),
      lessons: course.lessons.map((l) => ({
        id: l.id,
        title: l.title,
        content: l.content,
        sortOrder: l.sortOrder,
        updatedAt: l.updatedAt.toISOString(),
      })),
      knowledge: course.knowledge.map((k) => ({
        id: k.id,
        title: k.title,
        body: k.body,
        sourceLabel: k.sourceLabel,
        createdAt: k.createdAt.toISOString(),
      })),
    },
  };

  const filename = `edupulse-course-${id}.json`;
  return new NextResponse(JSON.stringify(payload, null, 2), {
    status: 200,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}
