"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";
import { COURSE_AUDIENCE_LABELS, COURSE_AUDIENCES, type CourseAudience } from "@/domain/course-audience";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function NewCoursePage() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [audience, setAudience] = useState<CourseAudience>("LEARNER");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    try {
      const res = await fetch("/api/courses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, audience }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "생성 실패");
      toast.success("코스가 생성되었습니다.");
      router.push(`/courses/${data.id}`);
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "오류가 발생했습니다.");
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <Card>
        <CardHeader>
          <CardTitle>새 코스</CardTitle>
          <CardDescription>대상 역할을 선택하면 AI 튜터와 UI 맥락에 반영됩니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="title">제목</Label>
              <Input
                id="title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="예: 수학 멘토링 — 질문 분류와 피드백 자동화"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="audience">주요 대상</Label>
              <select
                id="audience"
                className="flex h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--background)] px-3 text-sm"
                value={audience}
                onChange={(e) => setAudience(e.target.value as CourseAudience)}
              >
                {COURSE_AUDIENCES.map((a) => (
                  <option key={a} value={a}>
                    {COURSE_AUDIENCE_LABELS[a]}
                  </option>
                ))}
              </select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">설명</Label>
              <Textarea
                id="description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="해결하려는 페인 포인트, 운영 방식, 기대 효과를 적어 주세요."
              />
            </div>
            <div className="flex gap-2">
              <Button type="submit" disabled={pending} className="rounded-2xl">
                {pending ? "저장 중…" : "만들기"}
              </Button>
              <Button type="button" variant="secondary" className="rounded-2xl" onClick={() => router.back()}>
                취소
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
