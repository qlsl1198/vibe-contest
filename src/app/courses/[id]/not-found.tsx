import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function CourseNotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-4 px-4 py-24 text-center">
      <h1 className="text-2xl font-semibold">코스를 찾을 수 없습니다</h1>
      <p className="text-sm text-[var(--muted-foreground)]">삭제되었거나 주소가 잘못되었을 수 있습니다.</p>
      <Button asChild className="rounded-2xl">
        <Link href="/courses">코스 목록</Link>
      </Button>
    </div>
  );
}
