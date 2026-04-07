import { NextResponse } from "next/server";
import { knowledgeService } from "@/server/container";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const created = await knowledgeService.create(body);
    return NextResponse.json(created, { status: 201 });
  } catch (e) {
    const message = e instanceof Error ? e.message : "지식 조각 생성에 실패했습니다.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
