import { describe, expect, it } from "vitest";
import { getHeadlineVariant, getHeroHeadline } from "@/lib/content/headline";

describe("headline variants", () => {
  it("defaults to variant a", () => {
    expect(getHeadlineVariant()).toBe("a");
    expect(getHeroHeadline().headline).toMatch(/Pare de perder 2 horas/i);
  });

  it("returns headline with line2", () => {
    const h = getHeroHeadline();
    expect(h.headlineLine2.length).toBeGreaterThan(10);
  });
});
