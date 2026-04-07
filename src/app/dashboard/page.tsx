import Link from "next/link";
import { AlertTriangle } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const [courseCount, lessonCount, knowledgeCount, recent, coursesForHealth] = await Promise.all([
    prisma.course.count(),
    prisma.lesson.count(),
    prisma.knowledgeChunk.count(),
    prisma.course.findMany({ orderBy: { updatedAt: "desc" }, take: 5 }),
    prisma.course.findMany({
      include: { _count: { select: { lessons: true, knowledge: true } } },
    }),
  ]);

  const needsAttention = coursesForHealth.filter((c) => c._count.lessons === 0 || c._count.knowledge === 0);
  const avgLessonsPerCourse =
    courseCount === 0 ? null : Math.round((lessonCount / courseCount) * 10) / 10;
  const avgKnowledgePerCourse =
    courseCount === 0 ? null : Math.round((knowledgeCount / courseCount) * 10) / 10;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">대시보드</h1>
          <p className="mt-1 text-[var(--muted-foreground)]">
            콘텐츠 현황과 운영 점검이 필요한 코스를 확인하세요.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button asChild variant="secondary" className="w-fit rounded-2xl">
            <Link href="/help">도움말</Link>
          </Button>
          <Button asChild className="w-fit rounded-2xl">
            <Link href="/courses/new">새 코스</Link>
          </Button>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader>
            <CardDescription>코스</CardDescription>
            <CardTitle className="text-3xl tabular-nums">{courseCount}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>레슨</CardDescription>
            <CardTitle className="text-3xl tabular-nums">{lessonCount}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>지식 조각</CardDescription>
            <CardTitle className="text-3xl tabular-nums">{knowledgeCount}</CardTitle>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardDescription>코스당 평균</CardDescription>
            <CardTitle className="text-lg font-semibold leading-snug">
              {avgLessonsPerCourse === null ? "—" : `레슨 ${avgLessonsPerCourse}`}
              <br />
              {avgKnowledgePerCourse === null ? "" : `지식 ${avgKnowledgePerCourse}`}
            </CardTitle>
            <p className="text-xs text-[var(--muted-foreground)]">전체 코스 기준 단순 평균입니다.</p>
          </CardHeader>
        </Card>
      </div>

      {needsAttention.length > 0 ? (
        <Card className="mt-6 border-amber-500/30 bg-amber-500/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <AlertTriangle className="h-5 w-5 text-amber-600 dark:text-amber-400" aria-hidden />
              운영 점검 권장
            </CardTitle>
            <CardDescription>레슨 또는 지식 조각이 비어 있으면 AI·인쇄 품질이 떨어질 수 있습니다.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm">
              {needsAttention.map((c) => (
                <li key={c.id} className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[var(--border)] bg-[var(--background)]/60 px-3 py-2">
                  <span className="font-medium">{c.title}</span>
                  <span className="text-xs text-[var(--muted-foreground)]">
                    레슨 {c._count.lessons} · 지식 {c._count.knowledge}
                  </span>
                  <Button asChild size="sm" variant="secondary" className="rounded-lg">
                    <Link href={`/courses/${c.id}`}>열기</Link>
                  </Button>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      ) : null}

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <Card>
          <CardHeader>
            <CardTitle>최근 수정 코스</CardTitle>
            <CardDescription>빠르게 이어서 작업할 수 있습니다.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {recent.length === 0 ? (
              <p className="text-sm text-[var(--muted-foreground)]">아직 코스가 없습니다. 새 코스를 만들어 보세요.</p>
            ) : (
              <ul className="divide-y divide-[var(--border)] rounded-xl border border-[var(--border)]">
                {recent.map((c) => (
                  <li key={c.id} className="flex items-center justify-between gap-3 px-4 py-3">
                    <div>
                      <p className="font-medium">{c.title}</p>
                      <p className="text-xs text-[var(--muted-foreground)]">
                        업데이트 {c.updatedAt.toLocaleString("ko-KR")}
                      </p>
                    </div>
                    <Button asChild variant="secondary" size="sm" className="rounded-xl">
                      <Link href={`/courses/${c.id}`}>열기</Link>
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>바로 쓰는 기능</CardTitle>
            <CardDescription>실제 운영·배포에 쓰는 흐름입니다.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-[var(--muted-foreground)]">
            <ul className="space-y-2">
              <li className="rounded-xl border border-[var(--border)] bg-[var(--background)]/60 px-3 py-2">
                코스 화면 → <strong className="text-[var(--foreground)]">교안 인쇄</strong> (PDF 저장)
              </li>
              <li className="rounded-xl border border-[var(--border)] bg-[var(--background)]/60 px-3 py-2">
                지식 베이스에 FAQ·정책을 넣고 <strong className="text-[var(--foreground)]">AI 튜터</strong>로 검증
              </li>
              <li className="rounded-xl border border-[var(--border)] bg-[var(--background)]/60 px-3 py-2">
                <strong className="text-[var(--foreground)]">JSON 내보내기</strong>로 백업·이관
              </li>
            </ul>
            <Button asChild className="w-full rounded-2xl">
              <Link href="/help">도움말 전체 보기</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
