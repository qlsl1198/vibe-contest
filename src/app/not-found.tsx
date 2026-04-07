import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-4 px-4 py-24 text-center">
      <p className="text-sm font-medium text-[var(--muted-foreground)]">404</p>
      <h1 className="text-2xl font-semibold">페이지를 찾을 수 없습니다</h1>
      <p className="text-sm text-[var(--muted-foreground)]">주소가 바뀌었거나 삭제된 리소스일 수 있습니다.</p>
      <Button asChild className="rounded-2xl">
        <Link href="/">홈으로</Link>
      </Button>
    </div>
  );
}
