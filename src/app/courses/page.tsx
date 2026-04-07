import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { COURSE_AUDIENCE_LABELS, type CourseAudience } from "@/domain/course-audience";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export const dynamic = "force-dynamic";

function audienceBadge(audience: string) {
  const key = audience as CourseAudience;
  const label = COURSE_AUDIENCE_LABELS[key] ?? audience;
  return <Badge variant="secondary">{label}</Badge>;
}

type Props = { searchParams: Promise<{ q?: string }> };

export default async function CoursesPage({ searchParams }: Props) {
  const { q } = await searchParams;
  const query = q?.trim() ?? "";
  const where = query ? { title: { contains: query } } : {};

  const courses = await prisma.course.findMany({
    where,
    orderBy: { updatedAt: "desc" },
    include: { _count: { select: { lessons: true, knowledge: true } } },
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">코스</h1>
          <p className="mt-1 text-[var(--muted-foreground)]">
            역할·맥락을 정하고 레슨·지식 베이스를 함께 운영합니다.
          </p>
        </div>
        <Button asChild className="w-fit rounded-2xl">
          <Link href="/courses/new">새 코스 만들기</Link>
        </Button>
      </div>

      <form className="mt-6 flex max-w-xl flex-col gap-2 sm:flex-row sm:items-center" action="/courses" method="get">
        <label htmlFor="course-q" className="sr-only">
          코스 제목 검색
        </label>
        <Input
          id="course-q"
          name="q"
          type="search"
          defaultValue={query}
          placeholder="제목으로 검색…"
          className="flex-1"
          autoComplete="off"
        />
        <div className="flex gap-2">
          <Button type="submit" className="rounded-xl">
            검색
          </Button>
          {query ? (
            <Button asChild type="button" variant="secondary" className="rounded-xl">
              <Link href="/courses">초기화</Link>
            </Button>
          ) : null}
        </div>
      </form>

      {query ? (
        <p className="mt-2 text-sm text-[var(--muted-foreground)]">
          &quot;{query}&quot; 검색 결과 {courses.length}건
        </p>
      ) : null}

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {courses.length === 0 ? (
          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>{query ? "검색 결과가 없습니다" : "코스가 없습니다"}</CardTitle>
              <CardDescription>
                {query ? "다른 검색어를 시도하거나, 새 코스를 만들어 보세요." : "첫 코스를 만들면 레슨·지식·AI 튜터를 연결할 수 있습니다."}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="rounded-2xl">
                <Link href="/courses/new">새 코스</Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          courses.map((c) => (
            <Card key={c.id} className="flex flex-col">
              <CardHeader>
                <div className="flex flex-wrap items-center gap-2">
                  {audienceBadge(c.audience)}
                  <span className="text-xs text-[var(--muted-foreground)]">
                    레슨 {c._count.lessons} · 지식 {c._count.knowledge}
                  </span>
                </div>
                <CardTitle className="text-xl">{c.title}</CardTitle>
                <CardDescription className="line-clamp-2">{c.description || "설명 없음"}</CardDescription>
              </CardHeader>
              <CardContent className="mt-auto flex flex-wrap gap-2">
                <Button asChild className="rounded-xl">
                  <Link href={`/courses/${c.id}`}>관리</Link>
                </Button>
                <Button asChild variant="secondary" className="rounded-xl">
                  <Link href={`/courses/${c.id}/edit`}>수정</Link>
                </Button>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
