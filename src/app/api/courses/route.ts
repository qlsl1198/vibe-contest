import { NextResponse } from "next/server";
import { courseService } from "@/server/container";

export async function GET() {
  try {
    const data = await courseService.list();
    return NextResponse.json(data);
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "목록을 불러오지 못했습니다." }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const created = await courseService.create(body);
    return NextResponse.json(created, { status: 201 });
  } catch (e) {
    const message = e instanceof Error ? e.message : "생성에 실패했습니다.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
