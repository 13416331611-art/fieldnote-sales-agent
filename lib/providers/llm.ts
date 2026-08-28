import type { LlmProvider } from "./types";

export class OpenAICompatibleProvider implements LlmProvider {
  readonly name = "openai-compatible";
  constructor(private readonly config: { baseUrl: string; apiKey: string; model: string }) {}
  async generateStructured<T>({ system, prompt, schemaName }: { system: string; prompt: string; schemaName: string }): Promise<{ value: T; usage?: { inputTokens?: number; outputTokens?: number } }> {
    const response = await fetch(`${this.config.baseUrl.replace(/\/$/, "")}/chat/completions`, { method: "POST", headers: { authorization: `Bearer ${this.config.apiKey}`, "content-type": "application/json" }, body: JSON.stringify({ model: this.config.model, temperature: 0.1, response_format: { type: "json_object" }, messages: [{ role: "system", content: system }, { role: "user", content: prompt }] }), signal: AbortSignal.timeout(60_000) });
    if (!response.ok) throw new Error(`LLM provider returned ${response.status}`);
    const body = await response.json() as { choices: { message: { content: string } }[]; usage?: { prompt_tokens?: number; completion_tokens?: number } };
    try { return { value: JSON.parse(body.choices[0].message.content) as T, usage: { inputTokens: body.usage?.prompt_tokens, outputTokens: body.usage?.completion_tokens } }; }
    catch { throw new Error(`LLM returned invalid JSON for ${schemaName}`); }
  }
}

export function createLlmProvider(): LlmProvider {
  const apiKey = process.env.LLM_API_KEY;
  if (!apiKey) throw new Error("LLM_API_KEY is not configured; use demo mode or add a provider key");
  return new OpenAICompatibleProvider({ baseUrl: process.env.LLM_BASE_URL ?? "https://api.openai.com/v1", apiKey, model: process.env.LLM_MODEL ?? "gpt-5-mini" });
}
