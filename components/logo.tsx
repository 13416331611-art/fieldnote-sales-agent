import { Radar } from "lucide-react";

export function Logo({ compact = false }: { compact?: boolean }) {
  return <div className="logo"><span className="logoMark"><Radar size={18} aria-hidden="true" /></span>{!compact && <span>Fieldnote</span>}</div>;
}
