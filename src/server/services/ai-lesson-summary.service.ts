import OpenAI from "openai";

const SYSTEM = `당신은 교육 현장용 콘텐츠 편집자입니다.
- 레슨 본문을 읽고 한국어로 **3~5개의 불릿**으로 핵심만 요약합니다.
- 과장·추측은 하지 않고, 본문에 없는 내용은 넣지 않습니다.
- 마크다운 기호 없이, 각 줄은 "- " 로 시작합니다.`;

export class AiLessonSummaryService {
  constructor(private readonly client: OpenAI | null) {}

  isConfigured(): boolean {
    return this.client !== null;
  }

  async summarize(params: { courseTitle: string; lessonTitle: string; content: string }): Promise<string> {
    if (!this.client) {
      return "OPENAI_API_KEY가 설정되어 있지 않습니다. .env(또는 배포 환경 변수)에 키를 넣으면 레슨 AI 요약을 사용할 수 있습니다.";
    }

    const body = params.content.trim() || "(본문 없음)";
    const truncated = body.length > 14_000 ? `${body.slice(0, 14_000)}\n\n…(이하 생략)` : body;

    const completion = await this.client.chat.completions.create({
      model: "gpt-4o-mini",
      temperature: 0.25,
      messages: [
        { role: "system", content: SYSTEM },
        {
          role: "user",
          content: `코스: ${params.courseTitle}\n레슨: ${params.lessonTitle}\n\n본문:\n${truncated}`,
        },
      ],
    });

    return completion.choices[0]?.message?.content?.trim() || "요약을 생성하지 못했습니다.";
  }
}
