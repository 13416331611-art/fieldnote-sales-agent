import type { ResearchTask } from "./engine";
import type { ResearchTools, ToolObservation } from "./engine";

function observation(taskId: string, tool: string, candidatesFound: number, confidence: number, gaps: string[] = []): ToolObservation {
  return { taskId, tool, summary: `${candidatesFound} relevant records observed by ${tool}.`, candidatesFound, confidence, gaps, conflicts: [], marginalYield: Math.min(1, candidatesFound / 12) };
}

export const demoTools: ResearchTools = {
  async search(query) {
    const count = Math.max(1, 8 - (query.length % 6));
    const gaps = query.toLowerCase().includes("outdoor") ? [] : count < 4 ? ["outdoor retail category coverage is weak"] : [];
    return observation(query, "search_web", count, 0.78, gaps);
  },
  async verify(task: ResearchTask) { return observation(task.id, "verify_company", 3, 0.9); },
  async analyze(task: ResearchTask) { return observation(task.id, task.kind === "score" ? "score_leads" : "analyze_market", 0, 0.86); },
};
