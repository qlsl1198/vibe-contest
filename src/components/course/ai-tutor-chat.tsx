"use client";

import { useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { Loader2, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

type ChatMessage = { id: string; role: "user" | "assistant"; content: string };

function newId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `m-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

const WELCOME: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "안녕하세요. 이 코스의 지식 베이스와 설명을 바탕으로 질문에 답합니다. 평가 기준·운영 정책이 있다면 지식 조각으로 추가해 주세요.",
};

export function AiTutorChat({ courseId }: { courseId: string }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, chatLoading]);

  async function sendChat(e: React.FormEvent) {
    e.preventDefault();
    const text = chatInput.trim();
    if (!text || chatLoading) return;
    const userMsg: ChatMessage = { id: newId(), role: "user", content: text };
    const nextMessages: ChatMessage[] = [...messages, userMsg];
    setMessages(nextMessages);
    setChatInput("");
    setChatLoading(true);
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          courseId,
          messages: nextMessages.map(({ role, content }) => ({ role, content })),
        }),
      });
      const data = (await res.json()) as { reply?: string; error?: string; modelConfigured?: boolean };
      if (!res.ok) throw new Error(data.error ?? "응답 실패");
      setMessages((prev) => [...prev, { id: newId(), role: "assistant", content: data.reply ?? "" }]);
      if (data.modelConfigured === false) {
        toast.message("OPENAI_API_KEY 미설정", {
          description: "데모는 안내 문구만 표시됩니다. 배포 환경에 키를 설정하세요.",
        });
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "오류");
    } finally {
      setChatLoading(false);
    }
  }

  function resetChat() {
    setMessages([WELCOME]);
    setChatInput("");
  }

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <CardTitle>AI 튜터</CardTitle>
          <CardDescription>지식 베이스를 근거로 답변합니다. 키가 없으면 안내 문구만 반환합니다.</CardDescription>
        </div>
        <Button type="button" variant="secondary" size="sm" className="rounded-xl" onClick={resetChat}>
          <RotateCcw className="mr-1 h-4 w-4" aria-hidden />
          대화 초기화
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        <div
          ref={scrollRef}
          role="log"
          aria-live="polite"
          className="max-h-[min(420px,60vh)] space-y-3 overflow-y-auto rounded-xl border border-[var(--border)] bg-[var(--background)]/60 p-4"
        >
          {messages.map((m) => (
            <div
              key={m.id}
              className={
                m.role === "user"
                  ? "ml-auto max-w-[85%] rounded-2xl bg-[var(--primary)] px-4 py-2 text-sm text-[var(--primary-foreground)] shadow-sm"
                  : "mr-auto max-w-[85%] rounded-2xl border border-[var(--border)] bg-[var(--card)] px-4 py-2 text-sm text-[var(--foreground)] shadow-sm"
              }
            >
              <p className="whitespace-pre-wrap">{m.content}</p>
            </div>
          ))}
          {chatLoading ? (
            <div className="flex items-center gap-2 text-sm text-[var(--muted-foreground)]">
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              응답 생성 중…
            </div>
          ) : null}
        </div>
        <form onSubmit={sendChat} className="flex flex-col gap-2 sm:flex-row">
          <Textarea
            value={chatInput}
            onChange={(e) => setChatInput(e.target.value)}
            placeholder="이 코스 운영/학습에 대한 질문을 입력하세요."
            className="min-h-[88px] flex-1"
            aria-label="질문 입력"
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                e.currentTarget.form?.requestSubmit();
              }
            }}
          />
          <Button type="submit" disabled={chatLoading} className="h-11 shrink-0 rounded-xl sm:h-auto sm:min-w-[120px]">
            보내기
          </Button>
        </form>
        <p className="text-xs text-[var(--muted-foreground)]">Enter로 전송 · Shift+Enter로 줄바꿈</p>
      </CardContent>
    </Card>
  );
}
