"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Pencil, Trash2 } from "lucide-react";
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

export type KnowledgeRow = { id: string; title: string; body: string; sourceLabel: string };

export function KnowledgeSection({
  courseId,
  initialKnowledge,
}: {
  courseId: string;
  initialKnowledge: KnowledgeRow[];
}) {
  const router = useRouter();
  const [knowledge, setKnowledge] = useState(initialKnowledge);
  const [kTitle, setKTitle] = useState("");
  const [kBody, setKBody] = useState("");
  const [kSource, setKSource] = useState("");
  const [adding, setAdding] = useState(false);

  const [editOpen, setEditOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<KnowledgeRow | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editBody, setEditBody] = useState("");
  const [editSource, setEditSource] = useState("");
  const [editSaving, setEditSaving] = useState(false);

  const [deleteTarget, setDeleteTarget] = useState<KnowledgeRow | null>(null);

  useEffect(() => {
    setKnowledge(initialKnowledge);
  }, [initialKnowledge]);

  function refresh() {
    router.refresh();
  }

  async function addKnowledge(e: React.FormEvent) {
    e.preventDefault();
    setAdding(true);
    try {
      const res = await fetch("/api/knowledge", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseId,
          title: kTitle,
          body: kBody,
          sourceLabel: kSource,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "실패");
      setKnowledge((prev) => [data, ...prev]);
      setKTitle("");
      setKBody("");
      setKSource("");
      toast.success("지식 조각이 추가되었습니다.");
      refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "오류");
    } finally {
      setAdding(false);
    }
  }

  function openEdit(row: KnowledgeRow) {
    setEditTarget(row);
    setEditTitle(row.title);
    setEditBody(row.body);
    setEditSource(row.sourceLabel);
    setEditOpen(true);
  }

  async function saveEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editTarget) return;
    setEditSaving(true);
    try {
      const res = await fetch(`/api/knowledge/${editTarget.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: editTitle, body: editBody, sourceLabel: editSource }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "저장 실패");
      setKnowledge((prev) => prev.map((k) => (k.id === data.id ? data : k)));
      toast.success("저장되었습니다.");
      setEditOpen(false);
      refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "오류");
    } finally {
      setEditSaving(false);
    }
  }

  async function removeKnowledgeConfirmed() {
    if (!deleteTarget) return;
    const res = await fetch(`/api/knowledge/${deleteTarget.id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("삭제 실패");
    setKnowledge((prev) => prev.filter((k) => k.id !== deleteTarget.id));
    toast.success("지식 조각을 삭제했습니다.");
    refresh();
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_1.1fr]">
      <Card>
        <CardHeader>
          <CardTitle>지식 조각 추가</CardTitle>
          <CardDescription>강의자료·FAQ·정책을 짧은 단위로 쪼개 AI가 인용하기 쉽게 만듭니다.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={addKnowledge} className="space-y-3">
            <div className="space-y-2">
              <Label htmlFor="kt">제목</Label>
              <Input id="kt" value={kTitle} onChange={(e) => setKTitle(e.target.value)} required maxLength={200} />
              <p className="text-xs text-[var(--muted-foreground)]">{kTitle.length}/200</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-end justify-between gap-2">
                <Label htmlFor="kb">본문</Label>
                <span className="text-xs text-[var(--muted-foreground)]">{kBody.length}/50,000</span>
              </div>
              <Textarea id="kb" value={kBody} onChange={(e) => setKBody(e.target.value)} required maxLength={50_000} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="ks">출처 라벨 (선택)</Label>
              <Input
                id="ks"
                value={kSource}
                onChange={(e) => setKSource(e.target.value)}
                placeholder="예: 2026-1 학습가이드"
                maxLength={200}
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
          <CardTitle>등록된 지식</CardTitle>
          <CardDescription>AI 튜터가 우선 참고하는 근거입니다.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {knowledge.length === 0 ? (
            <p className="text-sm text-[var(--muted-foreground)]">지식 조각이 없습니다.</p>
          ) : (
            <ul className="space-y-3">
              {knowledge.map((k) => (
                <li key={k.id} className="rounded-xl border border-[var(--border)] bg-[var(--background)]/60 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-medium">{k.title}</p>
                      {k.sourceLabel ? (
                        <p className="mt-1 text-xs text-[var(--muted-foreground)]">출처: {k.sourceLabel}</p>
                      ) : null}
                      <p className="mt-2 whitespace-pre-wrap text-sm text-[var(--muted-foreground)]">{k.body}</p>
                    </div>
                    <div className="flex shrink-0 gap-1">
                      <Button
                        type="button"
                        variant="secondary"
                        size="icon"
                        className="rounded-lg"
                        onClick={() => openEdit(k)}
                        aria-label={`${k.title} 편집`}
                      >
                        <Pencil className="h-4 w-4" />
                      </Button>
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="rounded-lg"
                        onClick={() => setDeleteTarget(k)}
                        aria-label={`${k.title} 삭제`}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      <Dialog open={editOpen} onOpenChange={setEditOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-xl">
          <form onSubmit={saveEdit}>
            <DialogHeader>
              <DialogTitle>지식 조각 편집</DialogTitle>
              <DialogDescription>제목·본문·출처를 수정합니다.</DialogDescription>
            </DialogHeader>
            <div className="space-y-3 py-2">
              <div className="space-y-2">
                <Label htmlFor="k-edit-title">제목</Label>
                <Input id="k-edit-title" value={editTitle} onChange={(e) => setEditTitle(e.target.value)} required maxLength={200} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="k-edit-body">본문</Label>
                <Textarea id="k-edit-body" value={editBody} onChange={(e) => setEditBody(e.target.value)} required maxLength={50_000} className="min-h-[200px]" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="k-edit-src">출처 라벨</Label>
                <Input id="k-edit-src" value={editSource} onChange={(e) => setEditSource(e.target.value)} maxLength={200} />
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
        title="지식 조각을 삭제할까요?"
        description="삭제 후에는 복구할 수 없습니다."
        confirmLabel="삭제"
        variant="destructive"
        onConfirm={removeKnowledgeConfirmed}
      />
    </div>
  );
}
