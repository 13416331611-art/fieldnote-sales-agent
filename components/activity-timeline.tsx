import { AlertTriangle, Check, LoaderCircle, X } from "lucide-react";
import type { AgentRun } from "@/lib/domain";

export function ActivityTimeline({ actions, compact = false }: { actions: AgentRun["actions"]; compact?: boolean }) {
  return <div className={`timeline ${compact ? "timelineCompact" : ""}`}>{actions.map((action, index) => {
    const Icon = action.status === "warning" ? AlertTriangle : action.status === "failed" ? X : action.status === "running" ? LoaderCircle : Check;
    return <details className="timelineItem" key={action.id} open={!compact && index === actions.length - 1}><summary><span className={`timelineIcon ${action.status}`}><Icon size={14} /></span><span className="timelineText"><strong>{action.action}</strong><small>{action.agent} · {new Date(action.timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}</small></span><span className="timelineSummary">{action.summary}</span></summary><div className="decision"><b>Decision summary</b><p>{action.reason}</p><dl><div><dt>Tool</dt><dd>{action.tool ?? "Internal"}</dd></div><div><dt>Observation</dt><dd>{action.summary}</dd></div></dl></div></details>;
  })}</div>;
}
