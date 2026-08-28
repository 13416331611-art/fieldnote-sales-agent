import { Download, SlidersHorizontal } from "lucide-react";
import { AppShell } from "@/components/app-shell";
import { LeadsWorkspace } from "@/components/leads-workspace";
import { demoLeads } from "@/lib/demo-data";

export default async function LeadsPage({ params }: { params: Promise<{ runId: string }> }) {
  const { runId } = await params;
  return <AppShell title="Lead workspace" eyebrow="NovaCam / Germany" actions={<a href={`/api/runs/${runId}/export`} className="button primary compact"><Download size={15} />Export leads</a>}><div className="pageTabs"><a className="active">All leads <b>{demoLeads.length}</b></a><a>Qualified <b>18</b></a><a>High priority <b>5</b></a><a>Needs review <b>1</b></a><a>Rejected <b>2</b></a><button><SlidersHorizontal size={15} />Columns</button></div><LeadsWorkspace leads={demoLeads} runId={runId} /></AppShell>;
}
