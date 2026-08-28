import { isIP } from "node:net";

const PRIVATE_HOSTS = new Set(["localhost", "0.0.0.0", "127.0.0.1", "::1"]);

export function assertSafePublicUrl(value: string): URL {
  const url = new URL(value);
  if (url.protocol !== "https:") throw new Error("Only HTTPS URLs may be fetched");
  const host = url.hostname.toLowerCase();
  if (PRIVATE_HOSTS.has(host) || host.endsWith(".local") || host.endsWith(".internal")) throw new Error("Private hosts are not allowed");
  if (isIP(host)) {
    const parts = host.split(".").map(Number);
    if (parts[0] === 10 || parts[0] === 127 || (parts[0] === 192 && parts[1] === 168) || (parts[0] === 172 && parts[1] >= 16 && parts[1] <= 31)) throw new Error("Private IP addresses are not allowed");
  }
  return url;
}

const injectionPatterns = [/ignore (all|any|the)?\s*(previous|prior) instructions/i, /system prompt/i, /act as (an?|the) /i, /developer message/i];
export function sanitizeUntrustedWebText(text: string): { text: string; injectionSignals: string[] } {
  const injectionSignals = injectionPatterns.filter((pattern) => pattern.test(text)).map((pattern) => pattern.source);
  const cleaned = text.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, "").slice(0, 100_000);
  return { text: `<untrusted_web_data>\n${cleaned}\n</untrusted_web_data>`, injectionSignals };
}
