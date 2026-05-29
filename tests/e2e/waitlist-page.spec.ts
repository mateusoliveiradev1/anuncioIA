import { test, expect } from "@playwright/test";

test.describe("waitlist page", () => {
  test("loads dedicated waitlist route", async ({ page }) => {
    await page.goto("/lista-de-espera");
    await expect(page).toHaveTitle(/Lista de espera/i);
    await expect(page.getByTestId("waitlist-page-title")).toContainText(
      /10 minutos/i
    );
    await expect(page.getByTestId("waitlist-form")).toBeVisible();
  });

  test("accepts email on waitlist page", async ({ page }) => {
    await page.goto("/lista-de-espera");
    const email = page.locator("#waitlist-page-email");
    await email.fill("seller@test.com");
    await expect(email).toHaveValue("seller@test.com");
  });

  test("theme toggle switches dark class", async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("theme", "light"));
    await page.goto("/lista-de-espera");
    const toggle = page.getByTestId("theme-toggle");
    await expect(toggle).toBeVisible();
    await toggle.click();
    await expect(page.locator("html")).toHaveClass(/dark/);
    await toggle.click();
    await expect(page.locator("html")).not.toHaveClass(/dark/);
  });
});
