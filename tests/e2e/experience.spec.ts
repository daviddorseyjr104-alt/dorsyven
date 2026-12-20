import { test, expect } from "@playwright/test";

test("ROI calculator computes, validates and charts", async ({ page }) => {
  await page.goto("/industries/industrial-robotics#roi");
  const kpis = page.locator(".roi__kpis");
  await expect(kpis).toContainText("$84,000");
  await expect(kpis).toContainText("3.0 yrs");
  await expect(kpis).toContainText("33.6%");
  await expect(kpis).toContainText("$170,000");
  await page.getByLabel("Annual realizable labor savings").fill("0");
  await page.getByLabel("Additional annual contribution profit").fill("0");
  await expect(kpis).toContainText("Not reached");
  await page.getByLabel("Annual maintenance costs").fill("-5");
  await expect(page.getByText("Must be zero or more.")).toBeVisible();
  await page.getByRole("button", { name: "Reset to example" }).click();
  await expect(kpis).toContainText("$84,000");
  await page.getByText("View as table").click();
  await expect(page.locator("table").first()).toContainText("$170,000");
});

test("application explorer updates content and visualization", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("tab", { name: "Life sciences" }).click();
  await page.getByRole("button", { name: "Automated liquid handling" }).click();
  await expect(page.locator(".explorer__info h3")).toHaveText("Automated liquid handling");
  await expect(page.locator(".explorer__viz")).toContainText("AUTOMATED LIQUID HANDLING");
});

test("process system and network respond to input", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: /Compare/ }).first().click();
  await expect(page.locator(".process__diagram")).toContainText("Compare");
  await page.getByRole("button", { name: "Technical review" }).click();
  await expect(page.locator(".network__legend")).toContainText("Qualified engineers");
});

test("WebGL hero loads, pauses on request", async ({ page }) => {
  await page.goto("/");
  const layer = page.locator(".hero .scene-layer");
  await expect(layer).toHaveAttribute("data-status", /ready|fallback/, { timeout: 15000 });
  if ((await layer.getAttribute("data-status")) === "ready") {
    const btn = page.getByRole("button", { name: "Pause motion" });
    await btn.click();
    await expect(page.getByRole("button", { name: "Play motion" })).toHaveAttribute("aria-pressed", "true");
  }
});

test("without WebGL the static illustration and all content remain", async ({ page }) => {
  await page.addInitScript(() => {
    const orig = HTMLCanvasElement.prototype.getContext;
    // @ts-expect-error test override
    HTMLCanvasElement.prototype.getContext = function (type: string, ...rest: unknown[]) { return /webgl/.test(type) ? null : orig.call(this, type, ...rest); };
  });
  await page.goto("/");
  await expect(page.locator(".hero .scene-layer")).toHaveAttribute("data-status", "fallback");
  await expect(page.locator(".hero .scene-fallback svg")).toBeVisible();
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Engineering the next era");
});

test("reduced motion: hero is static and not scroll-pinned", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator(".hero")).toHaveAttribute("data-static", "true");
  const h = await page.locator(".hero").evaluate((el) => el.getBoundingClientRect().height);
  expect(h).toBeLessThan(1200);
});

test("mobile navigation opens, navigates and closes @mobile", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  await page.locator("#mobile-nav summary", { hasText: "Industries" }).click();
  await page.locator("#mobile-nav").getByRole("link", { name: "Life Sciences" }).click();
  await expect(page).toHaveURL(/life-sciences/);
  await expect(page.locator("#mobile-nav")).toHaveCount(0);
});

test("mega menu: hover opens, survives the move into the panel and a click, link navigates", async ({ page, isMobile }) => {
  test.skip(!!isMobile, "desktop navigation only");
  await page.goto("/about");
  const trigger = page.getByRole("button", { name: "Technology" });
  const tb = (await trigger.boundingBox())!;
  await page.mouse.move(tb.x + tb.width / 2, tb.y + tb.height / 2);
  const panel = page.locator("#mega-2");
  await expect(panel).toBeVisible();
  // Clicking the trigger right after hover-open must keep the panel open.
  await trigger.click();
  await page.waitForTimeout(600);
  await expect(panel).toBeVisible();
  // Travel slowly down into the panel (crossing the header gap), then click a link.
  const link = panel.getByRole("link", { name: /Partner ecosystem/ });
  const lb = (await link.boundingBox())!;
  await page.mouse.move(lb.x + 40, lb.y + lb.height / 2, { steps: 25 });
  await page.waitForTimeout(700);
  await expect(panel).toBeVisible();
  await link.click();
  await expect(page).toHaveURL(/\/partners$/);
});
