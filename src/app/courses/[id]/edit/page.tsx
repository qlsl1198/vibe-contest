"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { COURSE_AUDIENCE_LABELS, COURSE_AUDIENCES, type CourseAudience } from "@/domain/course-audience";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

type CourseDto = {
  id: string;
  title: string;
  description: string;
  audience: string;
};

export default function EditCoursePage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = params.id;

  const [loading, setLoading] = useState(true);
  const [pending, setPending] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [audience, setAudience] = useState<CourseAudience>("LEARNER");

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await fetch(`/api/courses/${id}`);
        const data = (await res.json()) as CourseDto & { error?: string };
        if (!res.ok) throw new Error(data.error ?? "불러오기 실패");
        if (cancelled) return;
        setTitle(data.title);
        setDescription(data.description ?? "");
        setAudience((data.audience as CourseAudience) ?? "LEARNER");
      } catch (e) {
        toast.error(e instanceof Error ? e.message : "오류");
        router.push("/courses");
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [id, router]);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPending(true);
    try {
      const res = await fetch(`/api/courses/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description, audience }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "저장 실패");
      toast.success("저장되었습니다.");
      router.push(`/courses/${id}`);
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "오류가 발생했습니다.");
    } finally {
      setPending(false);
    }
  }

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center text-sm text-[var(--muted-foreground)]">
        불러오는 중…
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10 sm:px-6">
      <Card>
        <CardHeader>
          <CardTitle>코스 수정</CardTitle>
          <CardDescription>메타 정보를 업데이트합니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={onSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="title">제목</Label>
              <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} required />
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
              <Textarea id="description" value={description} onChange={(e) => setDescription(e.target.value)} />
            </div>
            <div className="flex gap-2">
              <Button type="submit" disabled={pending} className="rounded-2xl">
                {pending ? "저장 중…" : "저장"}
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
