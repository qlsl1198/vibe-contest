"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { ChevronDown, ChevronUp, Pencil, Sparkles, Trash2 } from "lucide-react";
import { MarkdownPreview } from "@/components/markdown/markdown-preview";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ConfirmDialog } from "@/components/course/confirm-dialog";

export type LessonRow = { id: string; title: string; content: string; sortOrder: number };

export function LessonSection({
  courseId,
  courseTitle,
  initialLessons,
}: {
  courseId: string;
  courseTitle: string;
  initialLessons: LessonRow[];
}) {
  const router = useRouter();
  const [lessons, setLessons] = useState(initialLessons);
  const [lessonTitle, setLessonTitle] = useState("");
  const [lessonContent, setLessonContent] = useState("");
  const [adding, setAdding] = useState(false);
  const [previewOpen, setPreviewOpen] = useState<Record<string, boolean>>({});

  const [editOpen, setEditOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<LessonRow | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [editSaving, setEditSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<LessonRow | null>(null);

  const [summaryOpen, setSummaryOpen] = useState(false);
  const [summaryLesson, setSummaryLesson] = useState<LessonRow | null>(null);
  const [summaryText, setSummaryText] = useState("");
  const [summaryLoading, setSummaryLoading] = useState(false);

  useEffect(() => {
    setLessons(initialLessons);
  }, [initialLessons]);

  function refresh() {
    router.refresh();
  }

  async function addLesson(e: React.FormEvent) {
    e.preventDefault();
    setAdding(true);
    try {
      const res = await fetch("/api/lessons", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseId,
          title: lessonTitle,
          content: lessonContent,
          sortOrder: lessons.length,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "실패");
      setLessons((prev) => [...prev, data]);
      setLessonTitle("");
      setLessonContent("");
      toast.success("레슨이 추가되었습니다.");
      refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "오류");
    } finally {
      setAdding(false);
    }
  }

  function openEdit(lesson: LessonRow) {
    setEditTarget(lesson);
    setEditTitle(lesson.title);
    setEditContent(lesson.content);
    setEditOpen(true);
  }

  async function saveEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editTarget) return;
    setEditSaving(true);
    try {
      const res = await fetch(`/api/lessons/${editTarget.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: editTitle, content: editContent }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "저장 실패");
      setLessons((prev) => prev.map((l) => (l.id === data.id ? data : l)));
      toast.success("저장되었습니다.");
      setEditOpen(false);
      refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "오류");
    } finally {
      setEditSaving(false);
    }
  }

  async function moveLesson(index: number, dir: -1 | 1) {
    const j = index + dir;
    if (j < 0 || j >= lessons.length) return;
    const a = lessons[index];
    const b = lessons[j];
    try {
      const [res1, res2] = await Promise.all([
        fetch(`/api/lessons/${a.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sortOrder: b.sortOrder }),
        }),
        fetch(`/api/lessons/${b.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sortOrder: a.sortOrder }),
        }),
      ]);
      const data1 = await res1.json();
      const data2 = await res2.json();
      if (!res1.ok || !res2.ok) throw new Error(data1.error ?? data2.error ?? "순서 변경 실패");
      setLessons((prev) => {
        const copy = [...prev];
        copy[index] = data1;
        copy[j] = data2;
        return copy.sort((x, y) => x.sortOrder - y.sortOrder || x.title.localeCompare(y.title));
      });
      toast.success("순서를 변경했습니다.");
      refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "오류");
    }
  }

  async function openSummary(lesson: LessonRow) {
    setSummaryLesson(lesson);
    setSummaryText("");
    setSummaryOpen(true);
    setSummaryLoading(true);
    try {
      const res = await fetch("/api/ai/lesson-summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId, lessonId: lesson.id }),
      });
      const data = (await res.json()) as { summary?: string; error?: string; modelConfigured?: boolean };
      if (!res.ok) throw new Error(data.error ?? "요약 실패");
      setSummaryText(data.summary ?? "");
      if (data.modelConfigured === false) {
        toast.message("OPENAI_API_KEY 미설정", { description: "안내 문구만 표시됩니다." });
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "오류");
      setSummaryOpen(false);
    } finally {
      setSummaryLoading(false);
    }
  }

  async function removeLessonConfirmed() {
    if (!deleteTarget) return;
    const res = await fetch(`/api/lessons/${deleteTarget.id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("삭제 실패");
    setLessons((prev) => prev.filter((l) => l.id !== deleteTarget.id));
    toast.success("레슨을 삭제했습니다.");
    refresh();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
      <Card>
        <CardHeader>
          <CardTitle>레슨 추가</CardTitle>
          <CardDescription>수업 회차·모듈 단위로 정리해 두면 학습 흐름이 분명해집니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={addLesson} className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="lt">제목</Label>
              <Input
                id="lt"
                value={lessonTitle}
                onChange={(e) => setLessonTitle(e.target.value)}
                required
                maxLength={200}
              />
              <p className="text-xs text-[var(--muted-foreground)]">{lessonTitle.length}/200</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-end justify-between gap-2">
                <Label htmlFor="lc">본문 (마크다운)</Label>
                <span className="text-xs text-[var(--muted-foreground)]">{lessonContent.length}/100,000</span>
              </div>
              <Textarea
                id="lc"
                value={lessonContent}
                onChange={(e) => setLessonContent(e.target.value)}
                maxLength={100_000}
              />
            </div>
            <Button type="submit" className="rounded-xl" disabled={adding}>
              {adding ? "추가 중…" : "추가"}
            </Button>
          </form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>레슨 목록</CardTitle>
          <CardDescription>
            순서 변경·편집·삭제·<strong className="text-[var(--foreground)]">AI 요약</strong> — 코스 맥락:{" "}
            <span className="text-[var(--foreground)]">{courseTitle}</span>
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {lessons.length === 0 ? (
            <p className="text-sm text-[var(--muted-foreground)]">레슨이 없습니다.</p>
          ) : (
            <ul className="space-y-3">
              {lessons.map((l, idx) => (
                <li key={l.id} className="rounded-xl border border-[var(--border)] bg-[var(--background)]/60 p-4">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-medium">{l.title}</p>
                        <span className="text-xs text-[var(--muted-foreground)]">순서 {l.sortOrder}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          className="rounded-lg"
                          onClick={() => setPreviewOpen((p) => ({ ...p, [l.id]: !p[l.id] }))}
                        >
                          <ChevronDown
                            className={`mr-1 h-4 w-4 transition ${previewOpen[l.id] ? "rotate-180" : ""}`}
                            aria-hidden
                          />
                          {previewOpen[l.id] ? "미리보기 닫기" : "마크다운 미리보기"}
                        </Button>
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          className="rounded-lg"
                          onClick={() => void openSummary(l)}
                        >
                          <Sparkles className="mr-1 h-4 w-4" aria-hidden />
                          AI 요약
                        </Button>
                      </div>
                      {previewOpen[l.id] ? (
                        <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-3">
                          <MarkdownPreview content={l.content} />
                        </div>
                      ) : (
                        <p className="line-clamp-4 whitespace-pre-wrap text-sm text-[var(--muted-foreground)]">
                          {l.content || "내용 없음"}
                        </p>
                      )}
                    </div>

                    <div className="flex shrink-0 flex-row gap-1 sm:flex-col">
                      <div className="flex gap-1">
                        <Button
                          type="button"
                          variant="secondary"
                          size="icon"
                          className="rounded-lg"
                          disabled={idx === 0}
                          onClick={() => moveLesson(idx, -1)}
                          aria-label="위로 이동"
                        >
                          <ChevronUp className="h-4 w-4" />
                        </Button>
                        <Button
                          type="button"
                          variant="secondary"
                          size="icon"
                          className="rounded-lg"
                          disabled={idx === lessons.length - 1}
                          onClick={() => moveLesson(idx, 1)}
                          aria-label="아래로 이동"
                        >
                          <ChevronDown className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="flex gap-1">
                        <Button
                          type="button"
                          variant="secondary"
                          size="icon"
                          className="rounded-lg"
                          onClick={() => openEdit(l)}
                          aria-label={`${l.title} 편집`}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          className="rounded-lg"
                          onClick={() => setDeleteTarget(l)}
                          aria-label={`${l.title} 삭제`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      <Dialog open={summaryOpen} onOpenChange={setSummaryOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>레슨 AI 요약</DialogTitle>
            <DialogDescription>
              {summaryLesson ? `「${summaryLesson.title}」 핵심 불릿` : "레슨을 선택하세요."}
            </DialogDescription>
          </DialogHeader>
          <div className="py-2 text-sm leading-relaxed text-[var(--foreground)]">
            {summaryLoading ? (
              <p className="text-[var(--muted-foreground)]">요약 생성 중…</p>
            ) : (
              <pre className="whitespace-pre-wrap font-sans">{summaryText}</pre>
            )}
          </div>
          <DialogFooter>
            <Button type="button" variant="secondary" className="rounded-xl" onClick={() => setSummaryOpen(false)}>
              닫기
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-xl">
          <form onSubmit={saveEdit}>
            <DialogHeader>
              <DialogTitle>레슨 편집</DialogTitle>
              <DialogDescription>제목과 본문을 수정합니다.</DialogDescription>
            </DialogHeader>
            <div className="space-y-3 py-2">
              <div className="space-y-2">
                <Label htmlFor="edit-title">제목</Label>
                <Input id="edit-title" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} required maxLength={200} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-content">본문</Label>
                <Textarea id="edit-content" value={editContent} onChange={(e) => setEditContent(e.target.value)} maxLength={100_000} className="min-h-[220px]" />
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="secondary" className="rounded-xl" onClick={() => setEditOpen(false)}>
                취소
              </Button>
              <Button type="submit" className="rounded-xl" disabled={editSaving}>
                {editSaving ? "저장 중…" : "저장"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title="레슨을 삭제할까요?"
        description="삭제 후에는 복구할 수 없습니다."
        confirmLabel="삭제"
        variant="destructive"
        onConfirm={removeLessonConfirmed}
      />
    </div>
  );
}
