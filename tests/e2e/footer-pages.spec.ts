import { test, expect } from "@playwright/test";
import { ALL_STATIC_PATHS } from "../../lib/paths";
import {
  ABOUT_PATH,
  CONTACT_PATH,
  DISCLAIMER_PATH,
  PRIVACY_PATH,
  TERMS_PATH,
} from "../../lib/paths";

const institutionalPages = [
  { path: ABOUT_PATH, heading: /Sobre o AnúncioIA/i },
  { path: CONTACT_PATH, heading: /Fale conosco/i },
  { path: PRIVACY_PATH, heading: /Política de privacidade/i },
  { path: TERMS_PATH, heading: /Termos de uso/i },
  { path: DISCLAIMER_PATH, heading: /Aviso legal/i },
];

test.describe("footer pages", () => {
  for (const { path, heading } of institutionalPages) {
    test(`loads ${path}`, async ({ page }) => {
      await page.goto(path);
      await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    });
  }

  test("footer links to all legal and company pages", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Sobre" }).click();
    await expect(page).toHaveURL(/\/sobre$/);
    await page.goto("/");
    await page.getByRole("link", { name: "Privacidade" }).click();
    await expect(page).toHaveURL(/\/privacidade$/);
  });

  test("sitemap includes static routes", async ({ request }) => {
    const res = await request.get("/sitemap.xml");
    expect(res.status()).toBe(200);
    const body = await res.text();
    for (const path of ALL_STATIC_PATHS) {
      expect(body).toContain(path);
    }
    expect(body).toContain("/sobre");
    expect(body).toContain("/aviso-legal");
  });
});
