import type { Metadata } from "next";
import Link from "next/link";
import { BookMarked, FileJson, Printer, Terminal } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "도움말·운영 가이드",
  description: "EduPulse 개요, 설치, 일상 운영, 백업·인쇄.",
};

export default function HelpPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight">도움말</h1>
      <p className="mt-4 text-pretty leading-relaxed text-[var(--muted-foreground)]">
        <strong className="text-[var(--foreground)]">EduPulse</strong>는 교육 운영자가 코스·레슨·FAQ·정책을 한곳에 모아 두고,{" "}
        <strong className="text-[var(--foreground)]">AI 튜터</strong>로 반복 질문에 대응하고{" "}
        <strong className="text-[var(--foreground)]">교안 인쇄·JSON 내보내기</strong>로 배포·백업까지 이어갈 수 있게 만든
        도구입니다. (자체 호스팅 기준)
      </p>

      <section className="mt-10 space-y-4">
        <h2 className="text-xl font-semibold">설치·실행 (로컬/서버)</h2>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Terminal className="h-5 w-5" aria-hidden />
              터미널
            </CardTitle>
            <CardDescription>저장소 클론 후 프로젝트 루트에서 실행합니다.</CardDescription>
          </CardHeader>
          <CardContent>
            <pre className="overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--background)] p-4 text-xs leading-relaxed">
{`docker compose up -d
cp .env.example .env
# OPENAI_API_KEY 입력
npx prisma migrate deploy
npx prisma db seed
npm run dev
# tailwind 오류 시: npm run dev:webpack`}
            </pre>
            <p className="mt-3 text-sm text-[var(--muted-foreground)]">
              브라우저: <code className="rounded bg-[var(--muted)] px-1">http://localhost:3000</code>
            </p>
          </CardContent>
        </Card>
      </section>

      <section className="mt-10 space-y-4">
        <h2 className="text-xl font-semibold">일상 운영 흐름</h2>
        <ol className="list-decimal space-y-3 pl-5 text-sm text-[var(--muted-foreground)]">
          <li>
            <strong className="text-[var(--foreground)]">코스</strong>를 만들고 대상(교강사/학습자/운영)과 설명을 적습니다.
          </li>
          <li>
            <strong className="text-[var(--foreground)]">레슨</strong>에 주차·모듈별 본문(마크다운)을 쌓고, 필요하면{" "}
            <strong className="text-[var(--foreground)]">AI 요약</strong>으로 핵심을 점검합니다.
          </li>
          <li>
            <strong className="text-[var(--foreground)]">지식 베이스</strong>에 FAQ·정책·가이드를 짧은 조각으로 넣습니다. AI
            튜터가 여기를 근거로 답합니다.
          </li>
          <li>
            수업/회의용으로 <strong className="text-[var(--foreground)]">교안 인쇄</strong> 페이지에서 PDF 저장(브라우저 인쇄)을
            활용합니다.
          </li>
          <li>
            이관·백업은 코스 화면의 <strong className="text-[var(--foreground)]">JSON 내보내기</strong>로 전체 스냅샷을
            받습니다.
          </li>
        </ol>
      </section>

      <section className="mt-10 grid gap-4 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Printer className="h-5 w-5" aria-hidden />
              인쇄·PDF
            </CardTitle>
            <CardDescription>코스 상세 → 「교안 인쇄」에서 레슨을 순서대로 모아 출력합니다.</CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <FileJson className="h-5 w-5" aria-hidden />
              백업
            </CardTitle>
            <CardDescription>JSON에는 코스·레슨·지식 조각이 포함됩니다. Git에 비밀·키를 넣지 마세요.</CardDescription>
          </CardHeader>
        </Card>
        <Card className="sm:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <BookMarked className="h-5 w-5" aria-hidden />
              코스 검색
            </CardTitle>
            <CardDescription>코스 목록 상단에서 제목으로 필터링할 수 있습니다.</CardDescription>
          </CardHeader>
        </Card>
      </section>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">FAQ</h2>
        <dl className="mt-4 space-y-4 text-sm text-[var(--muted-foreground)]">
          <div>
            <dt className="font-medium text-[var(--foreground)]">AI가 답을 못 할 때</dt>
            <dd className="mt-1">지식 조각을 더 쪼개 넣거나, 레슨 본문에 맥락을 보강하세요. 키가 없으면 AI는 안내만 합니다.</dd>
          </div>
          <div>
            <dt className="font-medium text-[var(--foreground)]">프로덕션 DB</dt>
            <dd className="mt-1">서버리스 배포 시 SQLite 대신 PostgreSQL(Neon 등)과 `DATABASE_URL` 전환을 권장합니다.</dd>
          </div>
        </dl>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Button asChild className="rounded-2xl">
          <Link href="/courses">코스 목록</Link>
        </Button>
        <Button asChild variant="secondary" className="rounded-2xl">
          <Link href="/dashboard">대시보드</Link>
        </Button>
      </div>
    </div>
  );
}
