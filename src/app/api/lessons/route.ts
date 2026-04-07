import { NextResponse } from "next/server";
import { lessonService } from "@/server/container";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const created = await lessonService.create(body);
    return NextResponse.json(created, { status: 201 });
  } catch (e) {
    const message = e instanceof Error ? e.message : "레슨 생성에 실패했습니다.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
