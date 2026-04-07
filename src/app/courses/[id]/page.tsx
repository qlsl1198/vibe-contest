import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { CourseWorkspace } from "@/app/courses/[id]/course-workspace";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const course = await prisma.course.findUnique({
    where: { id },
    select: { title: true, description: true },
  });
  if (!course) {
    return { title: "코스를 찾을 수 없음" };
  }
  const desc = course.description?.trim().slice(0, 160) || "EduPulse 코스 상세";
  return {
    title: course.title,
    description: desc,
    openGraph: { title: course.title, description: desc },
  };
}

export default async function CourseDetailPage({ params }: Params) {
  const { id } = await params;
  const course = await prisma.course.findUnique({
    where: { id },
    include: {
      lessons: { orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] },
      knowledge: { orderBy: { createdAt: "desc" } },
    },
  });

  if (!course) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <div className="mb-6">
        <p className="text-xs text-[var(--muted-foreground)]">
          <Link href="/courses" className="rounded-md hover:underline focus:outline-none focus:ring-2 focus:ring-[var(--ring)]">
            코스
          </Link>{" "}
          / {course.title}
        </p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">{course.title}</h1>
      </div>

      <CourseWorkspace
        course={{
          id: course.id,
          title: course.title,
          description: course.description,
          audience: course.audience,
        }}
        lessons={course.lessons.map((l) => ({
          id: l.id,
          title: l.title,
          content: l.content,
          sortOrder: l.sortOrder,
        }))}
        knowledge={course.knowledge.map((k) => ({
          id: k.id,
          title: k.title,
          body: k.body,
          sourceLabel: k.sourceLabel,
        }))}
      />
    </div>
  );
}
