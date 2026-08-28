import { demoLeads } from "@/lib/demo-data";

function cell(value: unknown): string { return `"${String(value ?? "").replaceAll('"', '""')}"`; }

export async function GET(_: Request, { params }: { params: Promise<{ runId: string }> }) {
  const { runId } = await params;
  const header = ["Rank", "Company", "Website", "Country", "City", "Type", "Segment", "Score", "Confidence", "Status", "Competitors", "Channels", "Market Coverage", "Why This Lead", "Sources"];
  const rows = demoLeads.map((lead) => [lead.rank, lead.company, lead.website, lead.country, lead.city, lead.type, lead.segment, lead.score, Math.round(lead.confidence * 100), lead.status, lead.competitors.join("; "), lead.channels.join("; "), lead.marketCoverage, lead.whyThisLead, lead.evidence.map((item) => item.url).join("; ")]);
  const csv = [header, ...rows].map((row) => row.map(cell).join(",")).join("\r\n");
  return new Response(`\uFEFF${csv}`, { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": `attachment; filename="${runId}-leads.csv"`, "x-content-type-options": "nosniff" } });
}
