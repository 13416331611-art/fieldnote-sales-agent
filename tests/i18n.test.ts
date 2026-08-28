import { describe, expect, it } from "vitest";
import { reverseTranslations, translations } from "@/lib/i18n";

describe("localization dictionary", () => {
  it("provides a reversible Chinese translation for every entry", () => {
    for (const [english, chinese] of Object.entries(translations)) {
      expect(chinese.trim().length).toBeGreaterThan(0);
      expect(translations[reverseTranslations[chinese]]).toBe(chinese);
    }
  });

  it("covers core navigation and agent terminology", () => {
    expect(translations["Research runs"]).toBe("调研任务");
    expect(translations["Agent activity"]).toBe("Agent 活动");
    expect(translations["Evidence"]).toBe("证据");
  });
});
