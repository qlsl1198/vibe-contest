import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--background)]/80 py-10 text-sm text-[var(--muted-foreground)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <p className="font-medium text-[var(--foreground)]">EduPulse</p>
          <p className="mt-1 max-w-md">
            교육 현장의 운영·질의·근거를 한 흐름으로 — AI는 서버에서만, 키는 저장소에 남지 않게.
          </p>
        </div>
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <Link className="hover:text-[var(--foreground)]" href="/help">
            도움말
          </Link>
          <Link className="hover:text-[var(--foreground)]" href="/dashboard">
            대시보드
          </Link>
          <Link className="hover:text-[var(--foreground)]" href="/courses">
            코스
          </Link>
          <a className="hover:text-[var(--foreground)]" href="https://nextjs.org" target="_blank" rel="noreferrer">
            Next.js
          </a>
        </div>
      </div>
    </footer>
  );
}
