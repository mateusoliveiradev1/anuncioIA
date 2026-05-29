import { describe, it, expect } from "vitest";
import {
  isValidCheckoutUrl,
  buildPrimaryCtaHref,
  buildWaitlistMailto,
  CTA_MODES,
} from "@/lib/cta";

describe("isValidCheckoutUrl", () => {
  it("accepts https hotmart URLs", () => {
    expect(
      isValidCheckoutUrl("https://pay.hotmart.com/checkout?off=abc")
    ).toBe(true);
  });

  it("rejects non-hotmart hosts", () => {
    expect(isValidCheckoutUrl("https://example.com")).toBe(false);
  });
});

describe("buildPrimaryCtaHref", () => {
  it("returns waitlist page in waitlist mode", () => {
    expect(
      buildPrimaryCtaHref(CTA_MODES.WAITLIST, "https://pay.hotmart.com/x")
    ).toEqual({ href: "/lista-de-espera" });
  });

  it("returns external hotmart link in checkout mode", () => {
    const result = buildPrimaryCtaHref(
      CTA_MODES.CHECKOUT,
      "https://pay.hotmart.com/checkout?off=test"
    );
    expect(result.href).toContain("hotmart");
    expect(result.external).toBe(true);
  });
});

describe("buildWaitlistMailto", () => {
  it("encodes email in mailto body", () => {
    const url = buildWaitlistMailto("seller@test.com", "contato@anuncioia.com.br");
    expect(url).toMatch(/^mailto:/);
    expect(url).toContain("seller%40test.com");
  });
});
