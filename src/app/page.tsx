import Link from "next/link";
import { ArrowRight, BookOpen, Brain, LineChart, ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const pillars = [
  {
    title: "교강사 업무 경감",
    body: "수업 설계·문의 대응을 지식 베이스와 AI 튜터가 나눠 맡아 반복 업무를 줄입니다.",
    icon: BookOpen,
  },
  {
    title: "학습자 경험",
    body: "코스 맥락에 맞는 안내와 자료 기반 답변으로 혼란을 줄입니다.",
    icon: Brain,
  },
  {
    title: "운영·배포",
    body: "교안 인쇄(PDF), JSON 내보내기로 회의·백업·이관까지 한 흐름으로 연결합니다.",
    icon: LineChart,
  },
];

export default function HomePage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <section className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="space-y-6">
          <Badge variant="secondary" className="w-fit">
            교육 운영 · 지식 베이스 · AI
          </Badge>
          <h1 className="text-balance text-4xl font-semibold tracking-tight text-[var(--foreground)] sm:text-5xl">
            교육 현장의 질문과 문서를 한곳에서 다루는{" "}
            <span className="bg-gradient-to-r from-teal-600 to-amber-500 bg-clip-text text-transparent dark:from-teal-300 dark:to-amber-300">
              운영 도구
            </span>
          </h1>
          <p className="max-w-xl text-pretty text-lg text-[var(--muted-foreground)]">
            코스·레슨·FAQ·정책을 구조화하고, AI 튜터는 지식을 근거로 답합니다. 수업·회의용{" "}
            <strong className="text-[var(--foreground)]">교안 인쇄</strong>와 데이터{" "}
            <strong className="text-[var(--foreground)]">백업(JSON)</strong>까지 이어집니다.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg" className="rounded-2xl">
              <Link href="/courses">
                코스로 시작
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </Button>
            <Button asChild variant="secondary" size="lg" className="rounded-2xl">
              <Link href="/dashboard">대시보드</Link>
            </Button>
            <Button asChild variant="secondary" size="lg" className="rounded-2xl">
              <Link href="/help">도움말</Link>
            </Button>
          </div>
          <p className="flex items-center gap-2 text-sm text-[var(--muted-foreground)]">
            <ShieldCheck className="h-4 w-4 text-teal-600 dark:text-teal-300" aria-hidden />
            OpenAI 키는 서버 환경 변수만 사용합니다.
          </p>
        </div>
        <Card className="border-teal-500/15 bg-[var(--card)]/80">
          <CardHeader>
            <CardTitle>왜 쓰나요?</CardTitle>
            <CardDescription>실제 운영에 맞춘 구조</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-sm text-[var(--muted-foreground)]">
            <ul className="space-y-3">
              <li className="rounded-xl border border-[var(--border)] bg-[var(--background)]/60 p-3">
                <strong className="text-[var(--foreground)]">지식 베이스</strong> — FAQ·정책을 짧은 조각으로 쌓아 AI가
                인용
              </li>
              <li className="rounded-xl border border-[var(--border)] bg-[var(--background)]/60 p-3">
                <strong className="text-[var(--foreground)]">역할별 코스</strong> — 교강사·학습자·운영 맥락을 분리
              </li>
              <li className="rounded-xl border border-[var(--border)] bg-[var(--background)]/60 p-3">
                <strong className="text-[var(--foreground)]">내보내기</strong> — JSON 백업, 브라우저 인쇄로 교안 PDF
              </li>
            </ul>
          </CardContent>
        </Card>
      </section>

      <section className="mt-20 grid gap-6 md:grid-cols-3">
        {pillars.map((p) => (
          <Card key={p.title} className="h-full">
            <CardHeader>
              <p.icon className="mb-2 h-8 w-8 text-teal-600 dark:text-teal-300" aria-hidden />
              <CardTitle className="text-base">{p.title}</CardTitle>
              <CardDescription>{p.body}</CardDescription>
            </CardHeader>
          </Card>
        ))}
      </section>
    </div>
  );
}
