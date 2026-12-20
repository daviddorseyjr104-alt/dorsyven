import { test, expect } from "@playwright/test";

import { ROUTES } from "./routes";

test.describe("every route", () => {
  for (const path of ROUTES) {
    test(`${path} renders with one h1, unique title, description, canonical and no console errors @mobile`, async ({ page }) => {
      const errors: string[] = [];
      page.on("pageerror", (e) => errors.push(String(e)));
      page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
      const res = await page.goto(path);
      expect(res?.status()).toBe(200);
      await expect(page.locator("h1")).toHaveCount(1);
      await expect(page).toHaveTitle(/Dorsyven Industries/);
      expect(await page.locator('meta[name="description"]').getAttribute("content")).toBeTruthy();
      expect(await page.locator('link[rel="canonical"]').getAttribute("href")).toContain(path === "/" ? "localhost:3200" : path);
      await page.waitForTimeout(400);
      expect(errors).toEqual([]);
    });
  }

  test("titles are unique across routes", async ({ request }) => {
    const titles = new Map<string, string>();
    for (const p of ROUTES) {
      const html = await (await request.get(p)).text();
      const t = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? "";
      expect(titles.has(t), `duplicate title "${t}" on ${p} and ${titles.get(t)}`).toBe(false);
      titles.set(t, p);
    }
  });

  test("internal links all resolve", async ({ page, request }) => {
    const seen = new Set<string>();
    for (const p of ROUTES) {
      await page.goto(p);
      const hrefs = await page.$$eval("a[href^='/']", (as) => as.map((a) => (a as HTMLAnchorElement).getAttribute("href")!));
      hrefs.forEach((h) => seen.add(h.split("#")[0].split("?")[0] || "/"));
    }
    for (const h of seen) expect((await request.get(h)).status(), h).toBe(200);
  });

  test("sitemap, robots, OG image and 404", async ({ request }) => {
    const sm = await (await request.get("/sitemap.xml")).text();
    for (const p of ROUTES) expect(sm).toContain(`http://localhost:3200${p === "/" ? "" : p}`);
    expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /api/");
    const og = await request.get("/opengraph-image");
    expect(og.headers()["content-type"]).toContain("image/png");
    expect((await request.get("/does-not-exist")).status()).toBe(404);
  });

  test("security headers are present", async ({ request }) => {
    const h = (await request.get("/")).headers();
    expect(h["content-security-policy"]).toContain("frame-ancestors 'none'");
    expect(h["x-content-type-options"]).toBe("nosniff");
    expect(h["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(h["x-powered-by"]).toBeUndefined();
  });
});
