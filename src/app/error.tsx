"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function GlobalError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto flex max-w-lg flex-col items-center gap-4 px-4 py-24 text-center">
      <h1 className="text-2xl font-semibold">문제가 발생했습니다</h1>
      <p className="text-sm text-[var(--muted-foreground)]">
        일시적인 오류일 수 있습니다. 다시 시도하거나 홈으로 돌아가 주세요.
        {error.digest ? (
          <span className="mt-2 block font-mono text-xs text-[var(--muted-foreground)]">ref: {error.digest}</span>
        ) : null}
      </p>
      <div className="flex flex-wrap justify-center gap-2">
        <Button type="button" className="rounded-2xl" onClick={() => reset()}>
          다시 시도
        </Button>
        <Button asChild variant="secondary" className="rounded-2xl">
          <Link href="/">홈으로</Link>
        </Button>
      </div>
    </div>
  );
}
