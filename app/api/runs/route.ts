import { NextResponse } from "next/server";
import { z } from "zod";
import { demoRun } from "@/lib/demo-data";
import { saveRun } from "@/lib/db";

const RequestSchema = z.object({ company: z.string().min(1).max(120), product: z.string().min(1).max(200), market: z.string().min(1).max(120), goal: z.string().min(1).max(500), mode: z.enum(["Fast", "Balanced", "Deep"]) }).passthrough();

export async function POST(request: Request) {
  const parsed = RequestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid research request", details: parsed.error.flatten() }, { status: 400 });
  const run = { ...demoRun, id: "nova-germany-001", company: parsed.data.company, product: parsed.data.product, market: parsed.data.market, objective: parsed.data.goal, mode: parsed.data.mode, createdAt: new Date().toISOString() };
  saveRun(run);
  return NextResponse.json({ id: run.id, status: run.status }, { status: 201 });
}
