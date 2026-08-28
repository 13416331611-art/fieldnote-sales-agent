import type { Evidence, Lead } from "./domain";

export const DEFAULT_WEIGHTS = {
  productFit: 25, channelFit: 20, marketReach: 15, competitivePresence: 15,
  segmentMatch: 10, partnershipPotential: 10, evidenceConfidence: 5,
} as const;

export type ScoreInputs = Record<keyof typeof DEFAULT_WEIGHTS, number>;

export function calculateScore(inputs: ScoreInputs, weights: Record<keyof ScoreInputs, number> = DEFAULT_WEIGHTS): number {
  const totalWeight = Object.values(weights).reduce((sum, value) => sum + value, 0);
  if (totalWeight <= 0) throw new Error("Scoring weights must total more than zero");
  const weighted = (Object.keys(weights) as (keyof ScoreInputs)[]).reduce((sum, key) => sum + inputs[key] * weights[key], 0);
  return Math.round((weighted / totalWeight) * 100);
}

export function evidenceCoverage(lead: Pick<Lead, "claims">): number {
  if (!lead.claims.length) return 0;
  return lead.claims.filter((claim) => claim.kind !== "fact" || claim.evidenceIds.length > 0).length / lead.claims.length;
}

export function sourceQualityScore(evidence: Evidence[]): number {
  if (!evidence.length) return 0;
  const quality = { primary: 1, authoritative: 0.9, secondary: 0.7, directory: 0.5 };
  return evidence.reduce((sum, item) => sum + quality[item.quality] * item.confidence, 0) / evidence.length;
}

export function canonicalCompanyKey(name: string, domain: string): string {
  const cleanDomain = domain.toLowerCase().replace(/^www\./, "").split("/")[0];
  const cleanName = name.toLowerCase().replace(/\b(gmbh|ag|se|kg|group|germany|deutschland)\b/g, "").replace(/[^a-z0-9]/g, "");
  return cleanDomain || cleanName;
}

export function deduplicateLeads<T extends { company: string; domain: string }>(leads: T[]): T[] {
  const seen = new Set<string>();
  return leads.filter((lead) => {
    const key = canonicalCompanyKey(lead.company, lead.domain);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
