import { randomUUID } from "node:crypto";
import type { AgentPlan, ResearchBudget } from "@/lib/domain";

export type ToolObservation = {
  taskId: string; tool: string; summary: string; candidatesFound: number; confidence: number;
  gaps: string[]; conflicts: string[]; marginalYield: number;
};

export type ResearchTask = {
  id: string; kind: "market" | "discover" | "verify" | "gap_search" | "score" | "deep_research";
  query?: string; segment?: string; priority: number; attempts: number;
};

export type AgentState = {
  iteration: number; phase: string; plan: AgentPlan; queue: ResearchTask[]; observations: ToolObservation[];
  decisions: string[]; searchesUsed: number; candidates: number; verified: number; qualified: number; stopReason?: string;
};

export interface ResearchTools {
  search(query: string): Promise<ToolObservation>;
  verify(task: ResearchTask): Promise<ToolObservation>;
  analyze(task: ResearchTask): Promise<ToolObservation>;
}

export const BUDGETS: Record<"Fast" | "Balanced" | "Deep", ResearchBudget> = {
  Fast: { maxIterations: 8, maxSearches: 6, maxPagesPerCompany: 2, maxTopAccounts: 5 },
  Balanced: { maxIterations: 18, maxSearches: 14, maxPagesPerCompany: 4, maxTopAccounts: 10 },
  Deep: { maxIterations: 35, maxSearches: 28, maxPagesPerCompany: 7, maxTopAccounts: 20 },
};

export function createPlan(input: { product: string; market: string; customerTypes: string[]; competitors: string[]; goal: string }): AgentPlan {
  return {
    objective: input.goal,
    targetMarket: input.market,
    idealCustomerProfile: ["Active business entity", "Relevant product category", "Route-to-market fit", "Reliable public evidence"],
    customerSegments: input.customerTypes,
    researchQuestions: ["Does the company operate in the target market?", "Does it sell adjacent products?", "What channel reach can be verified?"],
    searchStrategies: ["category", "competitor-channel", "specialist", "directory", "association", "trade-show"],
    successCriteria: ["Target lead count reached", "Every retained fact is sourced", "Segment coverage is sufficient"],
    stopConditions: ["Budget exhausted", "Marginal yield below 0.1 for three searches", "Target and coverage thresholds reached"],
  };
}

export function initialState(plan: AgentPlan): AgentState {
  const queue: ResearchTask[] = [
    { id: randomUUID(), kind: "market", priority: 100, attempts: 0 },
    ...plan.customerSegments.map((segment, index) => ({ id: randomUUID(), kind: "discover" as const, query: `${segment} ${plan.targetMarket}`, segment, priority: 90 - index, attempts: 0 })),
  ];
  return { iteration: 0, phase: "Planning", plan, queue, observations: [], decisions: ["Created structured plan and segment-aware task queue."], searchesUsed: 0, candidates: 0, verified: 0, qualified: 0 };
}

export function evaluateAndReplan(state: AgentState, observation: ToolObservation, budget: ResearchBudget): AgentState {
  const next = { ...state, observations: [...state.observations, observation], decisions: [...state.decisions], queue: [...state.queue] };
  next.candidates += observation.candidatesFound;
  if (observation.tool === "search_web") next.searchesUsed += 1;
  if (observation.confidence >= 0.75 && observation.tool === "verify_company") next.verified += Math.max(1, observation.candidatesFound);

  for (const gap of observation.gaps) {
    const alreadyQueued = next.queue.some((task) => task.kind === "gap_search" && task.query === gap);
    if (!alreadyQueued && next.searchesUsed < budget.maxSearches) {
      next.queue.push({ id: randomUUID(), kind: "gap_search", query: gap, priority: 95, attempts: 0 });
      next.decisions.push(`Replanned: added targeted search because ${gap}.`);
    }
  }
  if (observation.conflicts.length) {
    next.queue.push({ id: randomUUID(), kind: "gap_search", query: `resolve ${observation.conflicts[0]}`, priority: 99, attempts: 0 });
    next.decisions.push("Conflicting evidence detected; authoritative-source verification was prioritized.");
  }
  return next;
}

function shouldStop(state: AgentState, budget: ResearchBudget): string | undefined {
  if (state.iteration >= budget.maxIterations) return "Research iteration budget reached";
  if (state.searchesUsed >= budget.maxSearches) return "Search request budget reached";
  const yields = state.observations.filter((o) => o.tool === "search_web").slice(-3).map((o) => o.marginalYield);
  if (yields.length === 3 && yields.every((value) => value < 0.1)) return "Search marginal return remained below threshold";
  if (!state.queue.length) return "Planned research tasks completed";
  return undefined;
}

export async function runAgent(state: AgentState, tools: ResearchTools, budget: ResearchBudget): Promise<AgentState> {
  let current = state;
  while (true) {
    const stopReason = shouldStop(current, budget);
    if (stopReason) return { ...current, phase: "Completed", stopReason };
    const queue = [...current.queue].sort((a, b) => b.priority - a.priority);
    const task = queue.shift()!;
    current = { ...current, iteration: current.iteration + 1, phase: task.kind, queue };
    const observation = task.kind === "discover" || task.kind === "gap_search"
      ? await tools.search(task.query ?? task.segment ?? "")
      : task.kind === "verify" ? await tools.verify(task) : await tools.analyze(task);
    current = evaluateAndReplan(current, observation, budget);
    if ((task.kind === "discover" || task.kind === "gap_search") && observation.candidatesFound > 0) {
      current.queue.push({ id: randomUUID(), kind: "verify", segment: task.segment, priority: 85, attempts: 0 });
    }
  }
}
