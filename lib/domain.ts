import { z } from "zod";

export const EvidenceSchema = z.object({
  id: z.string(),
  url: z.string().url(),
  title: z.string(),
  domain: z.string(),
  retrievedAt: z.string(),
  excerpt: z.string(),
  supports: z.string(),
  quality: z.enum(["primary", "authoritative", "secondary", "directory"]),
  confidence: z.number().min(0).max(1),
});

export const ScoreDimensionSchema = z.object({
  key: z.string(), label: z.string(), score: z.number(), max: z.number(),
  reason: z.string(), evidenceIds: z.array(z.string()), confidence: z.number().min(0).max(1),
});

export const ClaimSchema = z.object({
  id: z.string(), kind: z.enum(["fact", "inference", "hypothesis"]), statement: z.string(),
  evidenceIds: z.array(z.string()), confidence: z.number().min(0).max(1), status: z.enum(["verified", "unverified", "conflicted"]),
});

export const LeadSchema = z.object({
  id: z.string(), rank: z.number(), company: z.string(), domain: z.string(), website: z.string().url(),
  city: z.string(), country: z.string(), type: z.enum(["Retailer", "Distributor", "Specialist", "Marketplace", "Reseller"]),
  segment: z.string(), status: z.enum(["Discovered", "Researching", "Verified", "Qualified", "High Priority", "Rejected", "Needs Review"]),
  score: z.number().min(0).max(100), confidence: z.number().min(0).max(1),
  productFit: z.number(), channelFit: z.number(), competitors: z.array(z.string()),
  channels: z.array(z.string()), categories: z.array(z.string()), marketCoverage: z.string(),
  summary: z.string(), whyThisLead: z.string(), opportunity: z.string(), risk: z.string(),
  approach: z.string(), evidence: z.array(EvidenceSchema), claims: z.array(ClaimSchema), scores: z.array(ScoreDimensionSchema),
  researchStatus: z.enum(["complete", "needs_review", "rejected"]), updatedAt: z.string(),
});

export const AgentActionSchema = z.object({
  id: z.string(), agent: z.string(), action: z.string(), tool: z.string().optional(), reason: z.string(),
  summary: z.string(), status: z.enum(["complete", "running", "warning", "failed"]), timestamp: z.string(),
});

export const AgentRunSchema = z.object({
  id: z.string(), company: z.string(), product: z.string(), market: z.string(), objective: z.string(),
  mode: z.enum(["Fast", "Balanced", "Deep"]), dataMode: z.enum(["demo", "live"]),
  status: z.enum(["Planning", "Searching", "Verifying", "Scoring", "DeepResearch", "Completed", "Failed", "Paused"]),
  progress: z.number(), leadsFound: z.number(), verifiedLeads: z.number(), qualifiedLeads: z.number(), highPriority: z.number(),
  confidence: z.number(), searchRequests: z.number(), llmCalls: z.number(), durationSeconds: z.number(), estimatedCost: z.number().nullable(),
  createdAt: z.string(), completedAt: z.string().nullable(), segments: z.array(z.object({ name: z.string(), count: z.number(), coverage: z.enum(["Strong", "Medium", "Weak"]) })),
  queries: z.array(z.object({ query: z.string(), strategy: z.string(), newLeads: z.number() })), actions: z.array(AgentActionSchema),
});

export type Evidence = z.infer<typeof EvidenceSchema>;
export type Lead = z.infer<typeof LeadSchema>;
export type AgentRun = z.infer<typeof AgentRunSchema>;

export type ResearchBudget = { maxIterations: number; maxSearches: number; maxPagesPerCompany: number; maxTopAccounts: number };
export type AgentPlan = { objective: string; targetMarket: string; idealCustomerProfile: string[]; customerSegments: string[]; researchQuestions: string[]; searchStrategies: string[]; successCriteria: string[]; stopConditions: string[] };
