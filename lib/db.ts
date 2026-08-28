import { DatabaseSync } from "node:sqlite";
import fs from "node:fs";
import path from "node:path";
import type { AgentRun, Lead } from "./domain";
import { demoLeads, demoRun } from "./demo-data";

let database: DatabaseSync | undefined;

function db(): DatabaseSync {
  if (database) return database;
  const configured = process.env.DATABASE_PATH ?? "./data/sales-agent.db";
  const filename = path.resolve(process.cwd(), configured);
  fs.mkdirSync(path.dirname(filename), { recursive: true });
  database = new DatabaseSync(filename);
  database.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS agent_runs (id TEXT PRIMARY KEY, payload TEXT NOT NULL, status TEXT NOT NULL, updated_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS leads (id TEXT PRIMARY KEY, run_id TEXT NOT NULL, payload TEXT NOT NULL, score INTEGER NOT NULL, status TEXT NOT NULL, updated_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS agent_actions (id TEXT PRIMARY KEY, run_id TEXT NOT NULL, payload TEXT NOT NULL, created_at TEXT NOT NULL);
    CREATE TABLE IF NOT EXISTS feedback (id INTEGER PRIMARY KEY AUTOINCREMENT, lead_id TEXT NOT NULL, value TEXT NOT NULL, note TEXT, created_at TEXT NOT NULL);
    CREATE INDEX IF NOT EXISTS idx_leads_run_score ON leads(run_id, score DESC);
  `);
  return database;
}

export function seedDemo(): void {
  const database = db();
  database.prepare("INSERT OR IGNORE INTO agent_runs (id, payload, status, updated_at) VALUES (?, ?, ?, ?)").run(demoRun.id, JSON.stringify(demoRun), demoRun.status, demoRun.completedAt ?? demoRun.createdAt);
  const insertLead = database.prepare("INSERT OR IGNORE INTO leads (id, run_id, payload, score, status, updated_at) VALUES (?, ?, ?, ?, ?, ?)");
  database.exec("BEGIN");
  try {
    demoLeads.forEach((lead) => insertLead.run(lead.id, demoRun.id, JSON.stringify(lead), lead.score, lead.status, lead.updatedAt));
    database.exec("COMMIT");
  } catch (error) {
    database.exec("ROLLBACK");
    throw error;
  }
}

export function saveRun(run: AgentRun): void {
  db().prepare("INSERT OR REPLACE INTO agent_runs (id, payload, status, updated_at) VALUES (?, ?, ?, ?)").run(run.id, JSON.stringify(run), run.status, new Date().toISOString());
}

export function getRun(id: string): AgentRun | undefined {
  seedDemo();
  const row = db().prepare("SELECT payload FROM agent_runs WHERE id = ?").get(id) as { payload: string } | undefined;
  return row ? JSON.parse(row.payload) as AgentRun : undefined;
}

export function getLeads(runId: string): Lead[] {
  seedDemo();
  const rows = db().prepare("SELECT payload FROM leads WHERE run_id = ? ORDER BY score DESC").all(runId) as { payload: string }[];
  return rows.map((row) => JSON.parse(row.payload) as Lead);
}

export function saveFeedback(leadId: string, value: string, note?: string): void {
  db().prepare("INSERT INTO feedback (lead_id, value, note, created_at) VALUES (?, ?, ?, ?)").run(leadId, value, note ?? null, new Date().toISOString());
}
