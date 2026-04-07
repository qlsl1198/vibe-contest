"use client";

import Link from "next/link";
import { Printer } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PrintToolbar({ courseId }: { courseId: string }) {
  return (
    <div className="no-print mb-8 flex flex-wrap items-center gap-2">
      <Button asChild variant="secondary" className="rounded-xl">
        <Link href={`/courses/${courseId}`}>← 코스로</Link>
      </Button>
      <Button type="button" className="rounded-xl" onClick={() => window.print()}>
        <Printer className="mr-2 h-4 w-4" aria-hidden />
        인쇄 / PDF 저장
      </Button>
      <p className="text-xs text-[var(--muted-foreground)]">브라우저 인쇄 대화상자에서 &quot;PDF로 저장&quot;을 선택하세요.</p>
    </div>
  );
}
