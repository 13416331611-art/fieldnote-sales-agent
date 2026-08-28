import type { AgentRun, Evidence, Lead } from "./domain";

const retrievedAt = "2026-08-20T09:30:00.000Z";

type Seed = {
  company: string; domain: string; city: string; type: Lead["type"]; segment: string; score: number;
  competitors: string[]; channels: string[]; categories: string[]; reach: string; status?: Lead["status"];
};

const seeds: Seed[] = [
  { company: "MediaMarktSaturn", domain: "mediamarktsaturn.com", city: "Ingolstadt", type: "Retailer", segment: "Consumer electronics", score: 94, competitors: ["GoPro", "DJI", "Insta360"], channels: ["Online", "Physical retail"], categories: ["Action cameras", "Consumer electronics"], reach: "National omnichannel network" },
  { company: "Globetrotter", domain: "globetrotter.de", city: "Hamburg", type: "Specialist", segment: "Outdoor retail", score: 91, competitors: ["GoPro", "DJI"], channels: ["Online", "Physical retail"], categories: ["Outdoor cameras", "Travel equipment"], reach: "Major German cities and nationwide ecommerce" },
  { company: "Foto Koch", domain: "fotokoch.de", city: "Düsseldorf", type: "Specialist", segment: "Camera specialist", score: 89, competitors: ["GoPro", "DJI", "Insta360"], channels: ["Online", "Physical retail"], categories: ["Cameras", "Action cameras", "Accessories"], reach: "National ecommerce and specialist store" },
  { company: "Cyberport", domain: "cyberport.de", city: "Dresden", type: "Retailer", segment: "Consumer electronics", score: 87, competitors: ["GoPro", "DJI"], channels: ["Online", "Physical retail"], categories: ["Consumer electronics", "Cameras"], reach: "Nationwide ecommerce and city stores" },
  { company: "Calumet Photographic", domain: "calumetphoto.de", city: "Hamburg", type: "Specialist", segment: "Camera specialist", score: 86, competitors: ["GoPro", "DJI"], channels: ["Online", "Physical retail", "B2B"], categories: ["Professional imaging", "Video"], reach: "Multi-city specialist network" },
  { company: "SportScheck", domain: "sportscheck.com", city: "Munich", type: "Retailer", segment: "Outdoor retail", score: 84, competitors: ["GoPro"], channels: ["Online", "Physical retail"], categories: ["Outdoor sports", "Wearable electronics"], reach: "National sporting goods channel" },
  { company: "Conrad Electronic", domain: "conrad.de", city: "Hirschau", type: "Distributor", segment: "Electronics distribution", score: 83, competitors: ["GoPro", "DJI"], channels: ["Online", "B2B"], categories: ["Electronics", "Imaging"], reach: "Germany-wide B2B and ecommerce" },
  { company: "Foto Erhardt", domain: "foto-erhardt.de", city: "Westerkappeln", type: "Specialist", segment: "Camera specialist", score: 82, competitors: ["GoPro", "DJI", "Insta360"], channels: ["Online", "Physical retail"], categories: ["Cameras", "Video", "Action cameras"], reach: "Regional stores and national ecommerce" },
  { company: "AC-Foto", domain: "ac-foto.com", city: "Aachen", type: "Specialist", segment: "Camera specialist", score: 80, competitors: ["GoPro", "DJI"], channels: ["Online", "Physical retail"], categories: ["Cameras", "Video"], reach: "Specialist national ecommerce" },
  { company: "Alternate", domain: "alternate.de", city: "Linden", type: "Retailer", segment: "Consumer electronics", score: 79, competitors: ["GoPro", "DJI"], channels: ["Online", "B2B"], categories: ["Consumer electronics", "Cameras"], reach: "National ecommerce" },
  { company: "Bergfreunde", domain: "bergfreunde.de", city: "Kirchentellinsfurt", type: "Retailer", segment: "Outdoor retail", score: 78, competitors: ["GoPro"], channels: ["Online"], categories: ["Outdoor sports", "Travel equipment"], reach: "DACH-focused ecommerce" },
  { company: "Enjoyyourcamera", domain: "enjoyyourcamera.com", city: "Hannover", type: "Specialist", segment: "Camera specialist", score: 77, competitors: ["GoPro", "Insta360"], channels: ["Online"], categories: ["Camera accessories", "Action cameras"], reach: "National specialist ecommerce" },
  { company: "Voelkner", domain: "voelkner.de", city: "Nuremberg", type: "Retailer", segment: "Consumer electronics", score: 76, competitors: ["GoPro", "DJI"], channels: ["Online"], categories: ["Electronics", "Imaging"], reach: "National ecommerce" },
  { company: "Foto Leistenschneider", domain: "foto-leistenschneider.de", city: "Düsseldorf", type: "Specialist", segment: "Camera specialist", score: 75, competitors: ["GoPro", "DJI"], channels: ["Online", "Physical retail"], categories: ["Cameras", "Video"], reach: "Regional store network" },
  { company: "Blue Tomato", domain: "blue-tomato.com", city: "Munich", type: "Retailer", segment: "Action sports", score: 74, competitors: ["GoPro"], channels: ["Online", "Physical retail"], categories: ["Boardsports", "Outdoor lifestyle"], reach: "European action-sports retail network" },
  { company: "Teltec", domain: "teltec.de", city: "Mainz", type: "Distributor", segment: "Professional video", score: 73, competitors: ["DJI"], channels: ["Online", "B2B", "Physical retail"], categories: ["Professional video", "Broadcast"], reach: "German professional video market" },
  { company: "Foto Gregor", domain: "fotogregor.de", city: "Cologne", type: "Specialist", segment: "Camera specialist", score: 72, competitors: ["GoPro"], channels: ["Online", "Physical retail"], categories: ["Cameras", "Video"], reach: "Regional specialist network" },
  { company: "Sport Conrad", domain: "sport-conrad.com", city: "Penzberg", type: "Retailer", segment: "Outdoor retail", score: 71, competitors: ["GoPro"], channels: ["Online", "Physical retail"], categories: ["Mountain sports", "Outdoor"], reach: "DACH alpine sports customers" },
  { company: "Computeruniverse", domain: "computeruniverse.net", city: "Friedberg", type: "Retailer", segment: "Consumer electronics", score: 69, competitors: ["DJI"], channels: ["Online"], categories: ["Consumer electronics"], reach: "National ecommerce" },
  { company: "FOTO HAMER", domain: "foto-hamer.de", city: "Bochum", type: "Specialist", segment: "Camera specialist", score: 68, competitors: ["GoPro"], channels: ["Online", "Physical retail"], categories: ["Cameras", "Accessories"], reach: "Regional specialist presence" },
  { company: "Outdoor Broker", domain: "outdoor-broker.de", city: "Rottendorf", type: "Retailer", segment: "Outdoor retail", score: 66, competitors: [], channels: ["Online"], categories: ["Outdoor equipment"], reach: "German ecommerce" },
  { company: "Coolblue Germany", domain: "coolblue.de", city: "Düsseldorf", type: "Retailer", segment: "Consumer electronics", score: 64, competitors: ["GoPro"], channels: ["Online", "Physical retail"], categories: ["Consumer electronics"], reach: "Growing German retail presence", status: "Needs Review" },
  { company: "Amazon Germany", domain: "amazon.de", city: "Munich", type: "Marketplace", segment: "Marketplace", score: 42, competitors: ["GoPro", "DJI", "Insta360"], channels: ["Marketplace"], categories: ["Consumer electronics"], reach: "National marketplace", status: "Rejected" },
  { company: "Example Camera Blog", domain: "example.invalid", city: "Berlin", type: "Reseller", segment: "Unverified", score: 18, competitors: [], channels: ["Unknown"], categories: ["Content"], reach: "Unknown", status: "Rejected" },
];

function makeEvidence(seed: Seed, index: number): Evidence[] {
  if (seed.domain.endsWith(".invalid")) return [];
  const base = `https://${seed.domain}`;
  return [
    { id: `ev-${index}-1`, url: base, title: `${seed.company} — official website`, domain: seed.domain, retrievedAt, excerpt: `Official site describes ${seed.company}'s ${seed.channels.join(" and ").toLowerCase()} presence and relevant product assortment.`, supports: `The company operates as a ${seed.type.toLowerCase()} in the ${seed.segment.toLowerCase()} segment.`, quality: "primary", confidence: 0.94 },
    { id: `ev-${index}-2`, url: `${base}/search?q=${encodeURIComponent(seed.competitors[0] ?? "action camera")}`, title: `${seed.company} product catalogue`, domain: seed.domain, retrievedAt, excerpt: seed.competitors.length ? `Catalogue snapshot contained products associated with ${seed.competitors.join(", ")}.` : "No supported competitor product claim was retained in the demo snapshot.", supports: seed.competitors.length ? `Carries or lists ${seed.competitors.join(", ")}.` : "Category relevance requires further verification.", quality: "primary", confidence: seed.competitors.length ? 0.88 : 0.52 },
  ];
}

const dimensionLabels = ["Product fit", "Channel fit", "Market reach", "Competitive presence", "Segment match", "Partnership potential", "Evidence confidence"];
const maxima = [25, 20, 15, 15, 10, 10, 5];

export const demoLeads: Lead[] = seeds.map((seed, index) => {
  const evidence = makeEvidence(seed, index + 1);
  const status = seed.status ?? (seed.score >= 85 ? "High Priority" : seed.score >= 70 ? "Qualified" : "Verified");
  const confidence = evidence.length ? Math.min(0.97, 0.68 + seed.score / 350) : 0.28;
  const scores = maxima.map((max, dim) => ({ id: undefined, key: dimensionLabels[dim].toLowerCase().replaceAll(" ", "_"), label: dimensionLabels[dim], max, score: Math.round((seed.score / 100) * max), reason: dim === 0 ? `Assortment and customer context indicate ${seed.categories[0].toLowerCase()} compatibility.` : dim === 1 ? `${seed.channels.join(" and ")} supports the requested route to market.` : `Evidence-backed estimate for ${dimensionLabels[dim].toLowerCase()}.`, evidenceIds: evidence.map((item) => item.id), confidence }));
  return {
    id: `lead-${String(index + 1).padStart(2, "0")}`, rank: index + 1, company: seed.company, domain: seed.domain,
    website: seed.domain.endsWith(".invalid") ? "https://example.com" : `https://${seed.domain}`, city: seed.city, country: "Germany", type: seed.type,
    segment: seed.segment, status, score: seed.score, confidence, productFit: scores[0].score, channelFit: scores[1].score,
    competitors: seed.competitors, channels: seed.channels, categories: seed.categories, marketCoverage: seed.reach,
    summary: `${seed.company} is a ${seed.type.toLowerCase()} serving the ${seed.segment.toLowerCase()} segment through ${seed.channels.join(" and ").toLowerCase()}.`,
    whyThisLead: `Its ${seed.segment.toLowerCase()} audience, ${seed.reach.toLowerCase()}, and ${seed.competitors.length ? "existing adjacent-brand assortment" : "potential category adjacency"} make it relevant to NovaCam's German channel strategy.`,
    opportunity: `Position NovaCam as a differentiated 360-degree and stabilization-led range extension for ${seed.segment.toLowerCase()} customers.`,
    risk: status === "Rejected" ? "Channel fit fails a must-have criterion or lacks sufficient reliable evidence." : seed.score < 75 ? "Category demand and buying authority require additional validation." : "Incumbent brand density may create margin and shelf-space objections.",
    approach: `Open with category expansion, retail differentiation, and a controlled sell-through pilot supported by staff enablement.`, evidence,
    claims: [
      { id: `cl-${index}-1`, kind: "fact", statement: `${seed.company} has a ${seed.channels.join(" and ").toLowerCase()} sales presence.`, evidenceIds: evidence.slice(0, 1).map((item) => item.id), confidence, status: evidence.length ? "verified" : "unverified" },
      { id: `cl-${index}-2`, kind: "inference", statement: "The current channel and category mix suggests meaningful NovaCam product fit.", evidenceIds: evidence.map((item) => item.id), confidence: Math.max(0.35, confidence - 0.12), status: evidence.length ? "verified" : "unverified" },
      { id: `cl-${index}-3`, kind: "hypothesis", statement: "A pilot assortment could win attention through 360-degree differentiation rather than direct price competition.", evidenceIds: [], confidence: 0.62, status: "unverified" },
    ], scores, researchStatus: status === "Rejected" ? "rejected" : status === "Needs Review" ? "needs_review" : "complete", updatedAt: retrievedAt,
  };
});

export const demoRun: AgentRun = {
  id: "nova-germany-001", company: "NovaCam", product: "AI-powered 4K action camera", market: "Germany",
  objective: "Identify and prioritize the best German consumer electronics, outdoor, camera specialist, and distribution partners.",
  mode: "Balanced", dataMode: "demo", status: "Completed", progress: 100, leadsFound: 63, verifiedLeads: 47, qualifiedLeads: 31, highPriority: 10,
  confidence: 0.89, searchRequests: 18, llmCalls: 0, durationSeconds: 724, estimatedCost: null,
  createdAt: "2026-08-20T09:18:00.000Z", completedAt: "2026-08-20T09:30:04.000Z",
  segments: [{ name: "Consumer electronics", count: 16, coverage: "Strong" }, { name: "Camera specialists", count: 14, coverage: "Strong" }, { name: "Outdoor retail", count: 11, coverage: "Medium" }, { name: "Distributors", count: 6, coverage: "Medium" }],
  queries: [
    { query: "consumer electronics retailers Germany action cameras", strategy: "Category search", newLeads: 18 },
    { query: "GoPro authorized reseller Germany", strategy: "Competitor channel mining", newLeads: 12 },
    { query: "Insta360 Händler Deutschland", strategy: "Competitor channel mining", newLeads: 9 },
    { query: "outdoor sports retailers Germany camera", strategy: "Segment expansion", newLeads: 7 },
    { query: "German camera specialist stores DJI action", strategy: "Specialist search", newLeads: 5 },
  ],
  actions: [
    ["Sales Research Planner", "Interpreted sales objective", "structured_plan", "Build an explicit ICP before searching.", "Defined four target segments and seven qualification criteria.", "complete"],
    ["Market Discovery", "Mapped German channel structure", "search_web", "Channel structure affects where discovery should start.", "Consumer electronics and camera specialists showed strongest initial relevance.", "complete"],
    ["Lead Discovery", "Expanded six search strategies", "search_web", "A single query would under-cover specialist and outdoor channels.", "63 candidate companies discovered across category, competitor, and directory searches.", "complete"],
    ["Lead Verification", "Verified entity and category evidence", "fetch_webpage", "Candidates cannot be scored as facts without source support.", "47 companies verified; 16 rejected or moved to review.", "complete"],
    ["Reflection", "Detected outdoor coverage gap", "reflect", "Only four outdoor leads had high-confidence category evidence.", "Replanned with German-language outdoor and competitor queries.", "warning"],
    ["Lead Discovery", "Researched missing outdoor segment", "search_web", "Close the coverage gap before ranking.", "Seven additional candidates found; three verified.", "complete"],
    ["Scoring", "Applied hybrid scoring model", "score_leads", "Rank only verified evidence and deterministic fit signals.", "31 qualified leads and 10 high-priority accounts identified.", "complete"],
    ["Account Intelligence", "Prepared top-account strategies", "research_account", "Top accounts need actionable sales preparation.", "Account briefs, risks, hypotheses, and meeting questions generated.", "complete"],
  ].map((item, index) => ({ id: `act-${index + 1}`, agent: item[0], action: item[1], tool: item[2], reason: item[3], summary: item[4], status: item[5] as "complete" | "warning", timestamp: new Date(Date.parse("2026-08-20T09:18:00.000Z") + index * 87000).toISOString() })),
};

export const dashboardRuns: AgentRun[] = [demoRun, { ...demoRun, id: "nordics-002", product: "Portable solar power station", market: "Nordics", status: "Paused", progress: 58, leadsFound: 37, verifiedLeads: 22, qualifiedLeads: 0, highPriority: 0, createdAt: "2026-08-18T14:10:00.000Z", completedAt: null }, { ...demoRun, id: "france-003", product: "Smart cycling radar", market: "France", mode: "Fast", progress: 100, leadsFound: 21, verifiedLeads: 17, qualifiedLeads: 12, highPriority: 4, createdAt: "2026-08-15T08:00:00.000Z" }];
