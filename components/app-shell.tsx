import { Bell, Search } from "lucide-react";
import { Sidebar } from "./sidebar";
import { LanguageSwitcher } from "./language-switcher";

export function AppShell({ children, title, eyebrow, actions }: { children: React.ReactNode; title: string; eyebrow?: string; actions?: React.ReactNode }) {
  return <div className="appFrame"><Sidebar /><div className="appMain"><header className="topbar"><div><span className="eyebrow">{eyebrow}</span><h1>{title}</h1></div><div className="topActions"><label className="globalSearch"><Search size={16} /><span className="srOnly">Search</span><input placeholder="Search leads, runs…" /><kbd>⌘ K</kbd></label><LanguageSwitcher compact />{actions}<button className="iconButton" aria-label="Notifications"><Bell size={18} /></button><span className="avatar">AL</span></div></header><main className="content">{children}</main></div></div>;
}
