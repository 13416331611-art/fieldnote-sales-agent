import { describe, expect, it } from "vitest";
import { BUDGETS, createPlan, evaluateAndReplan, initialState } from "@/lib/agent/engine";

describe("agent decision loop", () => {
  it("creates diverse structured strategies", () => { const plan = createPlan({ product: "Camera", market: "Germany", customerTypes: ["Retailer"], competitors: ["GoPro"], goal: "Find partners" }); expect(plan.searchStrategies.length).toBeGreaterThan(3); expect(plan.stopConditions.length).toBeGreaterThan(1); });
  it("replans when an observation exposes a gap", () => { const state = initialState(createPlan({ product: "Camera", market: "Germany", customerTypes: ["Retailer"], competitors: [], goal: "Find partners" })); const next = evaluateAndReplan(state, { taskId: "x", tool: "search_web", summary: "weak", candidatesFound: 1, confidence: .6, gaps: ["outdoor coverage is weak"], conflicts: [], marginalYield: .08 }, BUDGETS.Balanced); expect(next.queue.some((task) => task.kind === "gap_search")).toBe(true); expect(next.decisions.at(-1)).toContain("Replanned"); });
  it("prioritizes conflict resolution", () => { const state = initialState(createPlan({ product: "Camera", market: "Germany", customerTypes: ["Retailer"], competitors: [], goal: "Find partners" })); const next = evaluateAndReplan(state, { taskId: "x", tool: "verify_company", summary: "conflict", candidatesFound: 1, confidence: .7, gaps: [], conflicts: ["store count 52 vs 61"], marginalYield: 0 }, BUDGETS.Balanced); expect(next.queue.some((task) => task.priority === 99)).toBe(true); });
});
