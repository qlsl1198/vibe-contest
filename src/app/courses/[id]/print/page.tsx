import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { PrintToolbar } from "@/components/course/print-toolbar";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { id } = await params;
  const course = await prisma.course.findUnique({ where: { id }, select: { title: true } });
  if (!course) return { title: "교안 인쇄" };
  return { title: `${course.title} — 교안`, description: "레슨 순서대로 교안 출력" };
}

export default async function CoursePrintPage({ params }: Params) {
  const { id } = await params;
  const course = await prisma.course.findUnique({
    where: { id },
    include: {
      lessons: { orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] },
    },
  });

  if (!course) notFound();

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 print:max-w-none print:py-4">
      <PrintToolbar courseId={course.id} />

      <article className="print:text-black">
        <header className="mb-10 border-b border-[var(--border)] pb-6 print:mb-6 print:border-b print:pb-4">
          <p className="text-xs text-[var(--muted-foreground)] print:text-gray-600">EduPulse · 교안</p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight print:text-2xl">{course.title}</h1>
          {course.description ? (
            <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-[var(--muted-foreground)] print:text-gray-700">
              {course.description}
            </p>
          ) : null}
          <p className="mt-4 text-xs text-[var(--muted-foreground)] print:text-gray-500">
            출력 시각: {new Date().toLocaleString("ko-KR")}
          </p>
        </header>

        {course.lessons.length === 0 ? (
          <p className="text-sm text-[var(--muted-foreground)]">등록된 레슨이 없습니다.</p>
        ) : (
          <div className="space-y-10 print:space-y-8">
            {course.lessons.map((l, idx) => (
              <section key={l.id} className="break-inside-avoid">
                <h2 className="text-xl font-semibold print:text-lg">
                  {idx + 1}. {l.title}
                </h2>
                <div className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[var(--foreground)] print:text-gray-900">
                  {l.content?.trim() ? l.content : "(본문 없음)"}
                </div>
              </section>
            ))}
          </div>
        )}
      </article>
    </div>
  );
}
