"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, Database, FileText, Gauge, HelpCircle, LayoutDashboard, Plus, Settings, Sparkles } from "lucide-react";
import { Logo } from "./logo";

const primary = [
  ["Overview", "/dashboard", LayoutDashboard], ["Research runs", "/runs/nova-germany-001", Sparkles],
  ["Leads", "/runs/nova-germany-001/leads", Database], ["Reports", "/runs/nova-germany-001/report", FileText], ["Evaluations", "/evaluations", Gauge],
] as const;

export function Sidebar() {
  const pathname = usePathname();
  return <aside className="sidebar">
    <div className="sidebarTop"><Logo /><Link className="iconButton" href="/new" aria-label="Create new research run"><Plus size={18} /></Link></div>
    <nav aria-label="Primary navigation">
      {primary.map(([label, href, Icon]) => <Link key={href} href={href} className={`navItem ${pathname === href || (href.includes("/runs/") && pathname.startsWith(href) && label === "Research runs") ? "active" : ""}`}><Icon size={17} aria-hidden="true" /><span>{label}</span></Link>)}
    </nav>
    <div className="sidebarSection"><span className="sidebarLabel">Workspace</span><button className="workspace"><span className="avatar">NC</span><span><strong>NovaCam</strong><small>Demo workspace</small></span></button></div>
    <div className="sidebarFoot"><Link className="navItem" href="/settings"><Settings size={17} />Settings</Link><a className="navItem" href="https://github.com" target="_blank" rel="noreferrer"><HelpCircle size={17} />Documentation</a><div className="demoPanel"><BarChart3 size={16} /><div><strong>Demo dataset</strong><p>Snapshot data, not live research.</p></div></div></div>
  </aside>;
}
