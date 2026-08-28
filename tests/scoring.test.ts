import { describe, expect, it } from "vitest";
import { calculateScore, canonicalCompanyKey, deduplicateLeads, evidenceCoverage } from "@/lib/scoring";

describe("hybrid scoring", () => {
  it("returns 100 for full normalized signals", () => expect(calculateScore({ productFit: 1, channelFit: 1, marketReach: 1, competitivePresence: 1, segmentMatch: 1, partnershipPotential: 1, evidenceConfidence: 1 })).toBe(100));
  it("respects weighted inputs", () => expect(calculateScore({ productFit: 1, channelFit: 0, marketReach: 0, competitivePresence: 0, segmentMatch: 0, partnershipPotential: 0, evidenceConfidence: 0 })).toBe(25));
  it("rejects an invalid weight total", () => expect(() => calculateScore({ productFit: 1, channelFit: 1, marketReach: 1, competitivePresence: 1, segmentMatch: 1, partnershipPotential: 1, evidenceConfidence: 1 }, { productFit: 0, channelFit: 0, marketReach: 0, competitivePresence: 0, segmentMatch: 0, partnershipPotential: 0, evidenceConfidence: 0 })).toThrow());
});

describe("deduplication", () => {
  it("normalizes corporate suffixes and domains", () => expect(canonicalCompanyKey("Media Markt Germany GmbH", "www.mediamarkt.de/path")).toBe("mediamarkt.de"));
  it("keeps one entity per canonical domain", () => expect(deduplicateLeads([{ company: "A GmbH", domain: "www.a.de" }, { company: "A Germany", domain: "a.de" }])).toHaveLength(1));
});

describe("evidence coverage", () => {
  it("does not require sources for explicitly labeled hypotheses", () => expect(evidenceCoverage({ claims: [{ kind: "fact", evidenceIds: ["e1"] }, { kind: "hypothesis", evidenceIds: [] }] } as never)).toBe(1));
});
