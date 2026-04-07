"use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { cn } from "@/lib/utils";

export function MarkdownPreview({ content }: { content: string }) {
  if (!content.trim()) {
    return <p className="text-sm text-[var(--muted-foreground)]">내용 없음</p>;
  }

  return (
    <div className="md-prose max-w-none text-sm leading-relaxed text-[var(--foreground)]">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          h1: (props) => <h3 className="mt-3 text-base font-semibold first:mt-0" {...props} />,
          h2: (props) => <h4 className="mt-3 text-sm font-semibold first:mt-0" {...props} />,
          h3: (props) => <h5 className="mt-2 text-sm font-semibold first:mt-0" {...props} />,
          p: (props) => <p className="mt-2 whitespace-pre-wrap first:mt-0" {...props} />,
          ul: (props) => <ul className="mt-2 list-disc space-y-1 pl-5" {...props} />,
          ol: (props) => <ol className="mt-2 list-decimal space-y-1 pl-5" {...props} />,
          li: (props) => <li className="leading-relaxed" {...props} />,
          a: (props) => (
            <a
              className="font-medium text-teal-700 underline underline-offset-4 dark:text-teal-300"
              target="_blank"
              rel="noreferrer noopener"
              {...props}
            />
          ),
          pre: (props) => (
            <pre
              className={cn(
                "mt-3 overflow-x-auto rounded-lg border border-[var(--border)] bg-[var(--background)] p-3 text-xs",
              )}
              {...props}
            />
          ),
          code: ({ className, children, ...props }) => {
            const isBlock = /language-/.test(className ?? "");
            if (isBlock) {
              return (
                <code className={cn("block font-mono text-[0.85rem] leading-relaxed", className)} {...props}>
                  {children}
                </code>
              );
            }
            return (
              <code className="rounded bg-[var(--muted)] px-1 py-0.5 font-mono text-[0.85em]" {...props}>
                {children}
              </code>
            );
          },
          blockquote: (props) => (
            <blockquote
              className="mt-2 border-l-2 border-teal-500/50 pl-3 text-[var(--muted-foreground)]"
              {...props}
            />
          ),
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  );
}
