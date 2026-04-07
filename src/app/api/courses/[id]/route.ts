import { NextResponse } from "next/server";
import { courseService } from "@/server/container";

type Params = { params: Promise<{ id: string }> };

export async function GET(_: Request, { params }: Params) {
  const { id } = await params;
  const row = await courseService.get(id);
  if (!row) return NextResponse.json({ error: "없는 코스입니다." }, { status: 404 });
  return NextResponse.json(row);
}

export async function PATCH(req: Request, { params }: Params) {
  try {
    const { id } = await params;
    const body = await req.json();
    const updated = await courseService.update(id, body);
    return NextResponse.json(updated);
  } catch (e) {
    const message = e instanceof Error ? e.message : "수정에 실패했습니다.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE(_: Request, { params }: Params) {
  try {
    const { id } = await params;
    await courseService.delete(id);
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "삭제에 실패했습니다." }, { status: 500 });
  }
}
