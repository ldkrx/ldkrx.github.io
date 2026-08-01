import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

async function waitForLife(page: Page) {
  await page.waitForFunction(
    () => typeof (globalThis as { __conwayLife?: unknown }).__conwayLife === "object",
  );
}

test("simulates the background and keeps it moving", async ({ page }) => {
  await page.goto("/");
  await waitForLife(page);

  const before = await page.evaluate(() => window.__conwayLife?.getState());
  expect(before?.cols).toBeGreaterThan(0);
  expect(before?.rows).toBeGreaterThan(0);
  expect(before?.count).toBeGreaterThan(0);

  await page.waitForTimeout(2500);
  const later = await page.evaluate(() => window.__conwayLife?.getState());
  expect(later?.gen).toBeGreaterThan(before?.gen ?? 0);
});

test("continues seamlessly across client-side navigation", async ({ page }) => {
  await page.goto("/");
  await waitForLife(page);
  await page.waitForTimeout(1200);

  const lifeRef = await page.evaluateHandle(() => window.__conwayLife);
  const before = await page.evaluate(() => window.__conwayLife?.getState());
  await page.getByRole("link", { name: /erp/i }).click();
  await page.waitForURL("**/projects/erp");

  expect(await page.evaluate((reference) => window.__conwayLife === reference, lifeRef)).toBe(true);
  const afterNavigation = await page.evaluate(() => window.__conwayLife?.getState());
  expect(afterNavigation?.cols).toBe(before?.cols);
  expect(afterNavigation?.rows).toBe(before?.rows);
  expect(afterNavigation?.gen).toBeGreaterThanOrEqual(before?.gen ?? 0);
});
