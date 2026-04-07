"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Copy, Download, MessageSquare, Printer, Trash2 } from "lucide-react";
import { AiTutorChat } from "@/components/course/ai-tutor-chat";
import { ConfirmDialog } from "@/components/course/confirm-dialog";
import { KnowledgeSection } from "@/components/course/knowledge-section";
import { LessonSection } from "@/components/course/lesson-section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { COURSE_AUDIENCE_LABELS, type CourseAudience } from "@/domain/course-audience";

type CourseBrief = { id: string; title: string; description: string; audience: string };
type LessonRow = { id: string; title: string; content: string; sortOrder: number };
type KnowledgeRow = { id: string; title: string; body: string; sourceLabel: string };

export function CourseWorkspace({
  course,
  lessons: initialLessons,
  knowledge: initialKnowledge,
}: {
  course: CourseBrief;
  lessons: LessonRow[];
  knowledge: KnowledgeRow[];
}) {
  const router = useRouter();
  const [deleteOpen, setDeleteOpen] = useState(false);

  const audienceLabel = COURSE_AUDIENCE_LABELS[course.audience as CourseAudience] ?? course.audience;

  async function copyCourseId() {
    try {
      await navigator.clipboard.writeText(course.id);
      toast.success("코스 ID를 복사했습니다.");
    } catch {
      toast.error("복사에 실패했습니다.");
    }
  }

  async function deleteCourse() {
    const res = await fetch(`/api/courses/${course.id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("삭제 실패");
    toast.success("코스가 삭제되었습니다.");
    router.push("/courses");
    router.refresh();
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border)] bg-[var(--card)]/60 p-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge>{audienceLabel}</Badge>
            <Badge variant="muted">레슨 {initialLessons.length}</Badge>
            <Badge variant="muted">지식 {initialKnowledge.length}</Badge>
          </div>
          <p className="max-w-3xl whitespace-pre-wrap text-sm text-[var(--muted-foreground)]">
            {course.description || "설명이 없습니다. 편집에서 채워 주세요."}
          </p>
          <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--muted-foreground)]">
            <span className="font-mono">ID {course.id}</span>
            <Button type="button" variant="secondary" size="sm" className="h-8 rounded-lg px-2" onClick={() => void copyCourseId()}>
              <Copy className="mr-1 h-3.5 w-3.5" aria-hidden />
              복사
            </Button>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button asChild variant="secondary" className="rounded-xl">
            <Link href={`/courses/${course.id}/print`} target="_blank" rel="noreferrer">
              <Printer className="mr-2 h-4 w-4" aria-hidden />
              교안 인쇄
            </Link>
          </Button>
          <Button asChild variant="secondary" className="rounded-xl">
            <a href={`/api/courses/${course.id}/export`} download>
              <Download className="mr-2 h-4 w-4" aria-hidden />
              JSON 내보내기
            </a>
          </Button>
          <Button asChild variant="secondary" className="rounded-xl">
            <Link href={`/courses/${course.id}/edit`}>메타 수정</Link>
          </Button>
          <Button variant="destructive" className="rounded-xl" type="button" onClick={() => setDeleteOpen(true)}>
            <Trash2 className="h-4 w-4" aria-hidden />
            코스 삭제
          </Button>
        </div>
      </div>

      <Tabs defaultValue="lessons" className="w-full">
        <TabsList className="grid w-full grid-cols-3 sm:inline-flex">
          <TabsTrigger value="lessons">레슨</TabsTrigger>
          <TabsTrigger value="knowledge">지식 베이스</TabsTrigger>
          <TabsTrigger value="ai">
            <MessageSquare className="mr-1 h-4 w-4" aria-hidden />
            AI 튜터
          </TabsTrigger>
        </TabsList>

        <TabsContent value="lessons">
          <LessonSection courseId={course.id} courseTitle={course.title} initialLessons={initialLessons} />
        </TabsContent>

        <TabsContent value="knowledge">
          <KnowledgeSection courseId={course.id} initialKnowledge={initialKnowledge} />
        </TabsContent>

        <TabsContent value="ai">
          <AiTutorChat courseId={course.id} />
        </TabsContent>
      </Tabs>

      <ConfirmDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title="코스를 삭제할까요?"
        description="연결된 레슨·지식 조각이 모두 삭제되며 복구할 수 없습니다."
        confirmLabel="삭제"
        variant="destructive"
        onConfirm={deleteCourse}
      />
    </div>
  );
}
