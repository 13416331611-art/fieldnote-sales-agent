import { describe, expect, it } from "vitest";
import { qualificationCases } from "@/evals/dataset";
import { evaluate } from "@/evals/metrics";

describe("evaluation metrics", () => { it("computes bounded reproducible metrics", () => { const result = evaluate(qualificationCases); Object.values(result).forEach((value) => { expect(value).toBeGreaterThanOrEqual(0); expect(value).toBeLessThanOrEqual(1); }); expect(result.precision).toBe(1); }); });
