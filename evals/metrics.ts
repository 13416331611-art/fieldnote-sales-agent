export type EvaluationCase = { expected: boolean; result: boolean; companyTypeExpected: string; companyTypeResult: string; supportedClaims: number; totalClaims: number; duplicate: boolean };
export function evaluate(cases: EvaluationCase[]) {
  const tp = cases.filter((c) => c.expected && c.result).length, fp = cases.filter((c) => !c.expected && c.result).length;
  const fn = cases.filter((c) => c.expected && !c.result).length;
  const precision = tp / Math.max(1, tp + fp), recall = tp / Math.max(1, tp + fn);
  return { precision, recall, f1: 2 * precision * recall / Math.max(.0001, precision + recall), companyTypeAccuracy: cases.filter((c) => c.companyTypeExpected === c.companyTypeResult).length / cases.length, evidenceCoverage: cases.reduce((s, c) => s + c.supportedClaims, 0) / cases.reduce((s, c) => s + c.totalClaims, 0), unsupportedClaimRate: 1 - cases.reduce((s, c) => s + c.supportedClaims, 0) / cases.reduce((s, c) => s + c.totalClaims, 0), duplicateRate: cases.filter((c) => c.duplicate).length / cases.length };
}
