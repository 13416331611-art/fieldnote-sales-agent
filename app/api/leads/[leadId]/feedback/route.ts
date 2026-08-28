import { NextResponse } from "next/server";
import { z } from "zod";
import { saveFeedback } from "@/lib/db";

const FeedbackSchema = z.object({ value: z.enum(["good", "bad", "not_relevant", "already_customer", "competitor", "do_not_contact"]), note: z.string().max(1000).optional() });

export async function POST(request: Request, { params }: { params: Promise<{ leadId: string }> }) {
  const { leadId } = await params;
  if (!/^lead-[a-zA-Z0-9-]+$/.test(leadId)) return NextResponse.json({ error: "Invalid lead id" }, { status: 400 });
  const parsed = FeedbackSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Invalid feedback" }, { status: 400 });
  saveFeedback(leadId, parsed.data.value, parsed.data.note);
  return NextResponse.json({ saved: true });
}
