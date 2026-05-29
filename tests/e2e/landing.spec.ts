import { test, expect } from "@playwright/test";

test.describe("landing page", () => {
  test("loads home with correct title", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/AnúncioIA/);
    await expect(page.getByTestId("hero-title")).toBeVisible();
  });

  test("hero and primary CTA visible", async ({ page }) => {
    await page.goto("/");
    const heroCta = page.getByTestId("hero-cta");
    await expect(heroCta).toBeVisible();
    await expect(heroCta).toHaveAttribute("href", "/lista-de-espera");
  });

  test("sections present", async ({ page }) => {
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: /Prompt guiado \+ sua revisão/i })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Do produto na mesa ao anúncio no ar/i })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Tudo na área de membros Hotmart/i })
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Perguntas que travam/i })
    ).toBeVisible();
  });

  test("urgency strip visible on hero", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("urgency-strip")).toBeVisible();
    await expect(page.getByTestId("urgency-strip")).toContainText(/240\+/);
  });

  test("hero demo and risk reversal present", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("hero-demo")).toBeVisible();
    await expect(page.getByTestId("hero-demo")).toContainText(/10 min/i);
    await expect(page.getByTestId("risk-reversal")).toBeVisible();
  });

  test("pack preview and comparison sections", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByTestId("pack-preview")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /Veja o que você baixa/i })
    ).toBeVisible();
    await expect(page.getByTestId("comparison-table")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: /ChatGPT solto vs pack/i })
    ).toBeVisible();
    await expect(page.getByText(/Seller eletrônicos · Shopee/i)).toBeVisible();
  });

  test("waitlist form accepts email", async ({ page }) => {
    await page.goto("/#waitlist");
    const email = page.locator("#email");
    await expect(email).toBeVisible();
    await email.fill("test@example.com");
    await expect(email).toHaveValue("test@example.com");
  });

  test("no horizontal overflow on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/");
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth + 2
    );
    expect(overflow).toBe(true);
  });

  test("no console errors on load", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });
    await page.goto("/");
    expect(errors).toEqual([]);
  });
});

test.describe("SEO", () => {
  test("meta description present", async ({ page }) => {
    await page.goto("/");
    const desc = await page.locator('meta[name="description"]').getAttribute("content");
    expect(desc?.length).toBeGreaterThan(50);
  });

  test("robots and sitemap", async ({ request }) => {
    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);

    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
  });

  test("JSON-LD FAQPage in page", async ({ page }) => {
    await page.goto("/");
    const scripts = await page
      .locator('script[type="application/ld+json"]')
      .allTextContents();
    const faq = scripts
      .map((s) => JSON.parse(s) as { "@type"?: string })
      .find((j) => j["@type"] === "FAQPage");
    expect(faq).toBeDefined();
  });
});
