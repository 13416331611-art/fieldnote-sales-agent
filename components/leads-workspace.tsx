"use client";

import Link from "next/link";
import { ChevronLeft, ChevronRight, Download, Filter, Search, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { useMemo, useState } from "react";
import type { Lead } from "@/lib/domain";
import { Badge } from "./badge";

function statusTone(status: Lead["status"]): "success" | "warning" | "danger" | "neutral" { return status === "High Priority" || status === "Qualified" ? "success" : status === "Rejected" ? "danger" : status === "Needs Review" ? "warning" : "neutral"; }

export function LeadsWorkspace({ leads, runId }: { leads: Lead[]; runId: string }) {
  const [query, setQuery] = useState("");
  const [type, setType] = useState("All types");
  const [status, setStatus] = useState("Active leads");
  const [sort, setSort] = useState("score");
  const filtered = useMemo(() => leads.filter((lead) => {
    const matchesQuery = `${lead.company} ${lead.city} ${lead.segment} ${lead.competitors.join(" ")}`.toLowerCase().includes(query.toLowerCase());
    const matchesType = type === "All types" || lead.type === type;
    const matchesStatus = status === "All statuses" || (status === "Active leads" ? lead.status !== "Rejected" : lead.status === status);
    return matchesQuery && matchesType && matchesStatus;
  }).sort((a, b) => sort === "confidence" ? b.confidence - a.confidence : sort === "company" ? a.company.localeCompare(b.company) : b.score - a.score), [leads, query, type, status, sort]);

  return <><div className="leadToolbar"><label className="leadSearch"><Search size={16} /><span className="srOnly">Search leads</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search companies, segments, competitors…" /></label><label className="selectControl"><Filter size={15} /><span className="srOnly">Company type</span><select value={type} onChange={(event) => setType(event.target.value)}><option>All types</option><option>Retailer</option><option>Distributor</option><option>Specialist</option><option>Marketplace</option></select></label><label className="selectControl"><span className="srOnly">Lead status</span><select value={status} onChange={(event) => setStatus(event.target.value)}><option>Active leads</option><option>All statuses</option><option>High Priority</option><option>Qualified</option><option>Needs Review</option><option>Rejected</option></select></label><button className="button secondary compact"><SlidersHorizontal size={15} />More filters</button><a className="button secondary compact" href={`/api/runs/${runId}/export`}><Download size={15} />Export CSV</a></div>
    <div className="leadTableWrap"><table className="leadTable"><thead><tr><th>Rank</th><th>Company</th><th>Type</th><th>Score</th><th>Confidence</th><th>Product fit</th><th>Channel fit</th><th>Competitors</th><th>Status</th><th><span className="srOnly">Open</span></th></tr></thead><tbody>{filtered.map((lead) => <tr key={lead.id}><td><span className="rank">{lead.rank}</span></td><td><Link className="tableCompany" href={`/runs/${runId}/leads/${lead.id}`}><span className="companyLogo">{lead.company.slice(0, 2).toUpperCase()}</span><span><b>{lead.company}</b><small>{lead.city}, {lead.country}</small></span></Link></td><td>{lead.type}</td><td><strong className={`tableScore ${lead.score >= 85 ? "high" : lead.score < 60 ? "low" : ""}`}>{lead.score}</strong></td><td><span className="confidenceCell"><ShieldCheck size={14} />{Math.round(lead.confidence * 100)}%</span></td><td><span className="miniBar"><i style={{ width: `${lead.productFit / 25 * 100}%` }} /></span><small>{lead.productFit}/25</small></td><td><span className="miniBar"><i style={{ width: `${lead.channelFit / 20 * 100}%` }} /></span><small>{lead.channelFit}/20</small></td><td><span className="brandStack">{lead.competitors.slice(0, 3).map((brand) => <i title={brand} key={brand}>{brand[0]}</i>)}{lead.competitors.length === 0 && <small>—</small>}</span></td><td><Badge tone={statusTone(lead.status)}>{lead.status}</Badge></td><td><Link className="rowArrow" aria-label={`Open ${lead.company}`} href={`/runs/${runId}/leads/${lead.id}`}><ChevronRight size={16} /></Link></td></tr>)}</tbody></table>{filtered.length === 0 && <div className="emptyState"><Search size={24} /><b>No leads match these filters</b><p>Try broadening the company type or status filter.</p></div>}</div>
    <div className="pagination"><span>Showing <b>{filtered.length}</b> of {leads.length} demo records</span><div><button aria-label="Previous page" disabled><ChevronLeft size={16} /></button><button className="current">1</button><button disabled>2</button><button aria-label="Next page" disabled><ChevronRight size={16} /></button></div><label>Sort by <select value={sort} onChange={(event) => setSort(event.target.value)}><option value="score">Lead score</option><option value="confidence">Confidence</option><option value="company">Company name</option></select></label></div></>;
}
