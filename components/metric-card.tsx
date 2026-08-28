import type { LucideIcon } from "lucide-react";

export function MetricCard({ label, value, detail, icon: Icon, tone = "blue" }: { label: string; value: string | number; detail: string; icon: LucideIcon; tone?: string }) {
  return <article className="metricCard"><div className={`metricIcon tone-${tone}`}><Icon size={18} /></div><div className="metricCopy"><span>{label}</span><strong>{value}</strong><small>{detail}</small></div></article>;
}
