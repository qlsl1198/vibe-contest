import OpenAI from "openai";
import type { KnowledgeChunk } from "@prisma/client";

const SYSTEM = `당신은 "EduPulse" 교육 지원 AI입니다.
- 교강사·수강생·교육 운영자의 질문에 정확하고 실무적으로 답합니다.
- 아래 [지식 베이스]에 없는 내용은 추측하지 말고, 부족하면 짧게 한국어로 알립니다.
- 마크다운을 사용해도 되며, 핵심은 불릿과 짧은 문단으로 정리합니다.`;

export type ChatMessage = { role: "user" | "assistant"; content: string };

export class AiTutorService {
  constructor(private readonly client: OpenAI | null) {}

  isConfigured(): boolean {
    return this.client !== null;
  }

  async reply(params: {
    courseTitle: string;
    chunks: KnowledgeChunk[];
    messages: ChatMessage[];
  }): Promise<string> {
    if (!this.client) {
      return "OPENAI_API_KEY가 설정되지 않아 AI 응답을 생성할 수 없습니다. 배포 환경의 서버 환경 변수를 확인해 주세요.";
    }

    const kb = params.chunks
      .map(
        (c) =>
          `### ${c.title}${c.sourceLabel ? ` (${c.sourceLabel})` : ""}\n${c.body}`,
      )
      .join("\n\n");

    const userBlocks = [
      `코스: ${params.courseTitle}`,
      kb.trim() ? `[지식 베이스]\n${kb}` : "[지식 베이스] 등록된 자료가 없습니다. 일반적인 교육 실무 관점에서 조언하세요.",
    ].join("\n\n");

    const completion = await this.client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.4,
      messages: [
        { role: "system", content: SYSTEM },
        { role: "user", content: userBlocks },
        ...params.messages.map((m) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        })),
      ],
    });

    const text = completion.choices[0]?.message?.content?.trim();
    return text || "응답을 생성하지 못했습니다.";
  }
}

export function createOpenAI(): OpenAI | null {
  const key = process.env.OPENAI_API_KEY?.trim();
  if (!key) return null;
  return new OpenAI({ apiKey: key });
}
