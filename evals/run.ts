import fs from "node:fs";
import path from "node:path";
import { qualificationCases } from "./dataset";
import { evaluate } from "./metrics";

const metrics = evaluate(qualificationCases);
const report = { id: new Date().toISOString(), datasetVersion: "demo-v1", cases: qualificationCases.length, metrics };
const output = path.resolve(process.cwd(), "evals/results");
fs.mkdirSync(output, { recursive: true });
fs.writeFileSync(path.join(output, `${Date.now()}.json`), JSON.stringify(report, null, 2));
for (const [key, value] of Object.entries(metrics)) console.log(`${key}: ${(value * 100).toFixed(1)}%`);
