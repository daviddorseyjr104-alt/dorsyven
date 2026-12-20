import { test, expect } from "@playwright/test";
import { readFileSync, existsSync } from "node:fs";

const LEADS = ".data/test/inquiries.ndjson";
const leads = () => (existsSync(LEADS) ? readFileSync(LEADS, "utf8").trim().split("\n").filter(Boolean).map((l) => JSON.parse(l)) : []);

test("project intake: validates each step, submits, persists and shows a real reference @mobile", async ({ page }) => {
  const company = `Test Co ${Date.now()}`;
  await page.goto("/start-project");
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.locator(".form-status--err")).toContainText("Select an industry");
  await page.getByRole("radio", { name: "Industrial robotics / manufacturing" }).check();
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("radio", { name: /CNC machine tending/ }).check();
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel(/What is happening today/).fill("Two CNC lathes sit idle during breaks and overnight; we want to evaluate machine tending.");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByLabel("Estimated project budget").selectOption("150-500k");
  await page.getByLabel("Project timeline").selectOption("6-12");
  await page.getByRole("button", { name: "Continue" }).click();
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.locator(".form-status--err")).toContainText("company name");
  await page.getByLabel("Company name").fill(company);
  await page.getByLabel("Your name").fill("Alex Tester");
  await page.getByLabel("Business email").fill("alex@example.com");
  await page.getByLabel("Job title").fill("Plant Manager");
  await page.getByRole("checkbox").check();
  await page.waitForTimeout(2600); // minimum human fill time enforced by the server
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByRole("heading", { name: "Review and submit" })).toBeVisible();
  await expect(page.getByText(company)).toBeVisible();
  await page.getByRole("button", { name: "Submit inquiry" }).click();
  const status = page.getByRole("status");
  await expect(status).toContainText("has been received");
  const ref = (await status.locator("strong").textContent())!.trim();
  expect(ref).toMatch(/^[0-9A-F]{8}$/);
  const stored = leads().find((l) => l.companyName === company);
  expect(stored).toBeTruthy();
  expect(stored.id.slice(0, 8).toUpperCase()).toBe(ref);
  expect(stored.application).toBe("cnc-tending");
  expect(stored.consent.given).toBe(true);
  expect(stored).not.toHaveProperty("website");
});

test("intake prefill from application explorer link", async ({ page }) => {
  await page.goto("/start-project?industry=life-sciences&application=liquid-handling");
  await expect(page.getByRole("heading", { name: /Describe the current operational challenge/ })).toBeVisible();
});

test("partnership form submits and persists", async ({ page }) => {
  const company = `Partner ${Date.now()}`;
  await page.goto("/partners#inquiry");
  await page.getByLabel("Organization type").selectOption("integrator");
  await page.getByLabel("Organization name").fill(company);
  await page.getByLabel("Website").fill("not a url");
  await page.getByLabel("Your name").fill("Sam Partner");
  await page.getByLabel("Business email").fill("sam@example.com");
  await page.getByLabel("Job title").fill("Director");
  await page.getByLabel(/collaboration do you have in mind/).fill("We integrate palletizing and machine-tending cells across Southern California.");
  await page.getByRole("checkbox").check();
  await page.getByRole("button", { name: /Submit partnership inquiry/ }).click();
  await expect(page.locator(".form-status--err")).toContainText("Website");
  await page.getByLabel("Website").fill("https://example.com");
  await page.waitForTimeout(2600);
  await page.getByRole("button", { name: /Submit partnership inquiry/ }).click();
  await expect(page.getByRole("status")).toContainText("has been received");
  expect(leads().some((l) => l.companyName === company && l.kind === "partnership")).toBe(true);
});

test.describe("inquiry API", () => {
  const base = { kind: "general", contactName: "Jo Api", email: "jo@example.com", message: "Hello there, this is a test message.", consent: true };
  const ip = () => ({ "x-forwarded-for": `10.0.${Math.floor(Math.random() * 250)}.${Math.floor(Math.random() * 250)}` });

  test("rejects invalid payloads with field errors (422)", async ({ request }) => {
    const r = await request.post("/api/inquiry", { headers: ip(), data: { ...base, email: "nope", consent: false, startedAt: Date.now() - 10000 } });
    expect(r.status()).toBe(422);
    const j = await r.json();
    expect(j.errors.email).toBeTruthy();
    expect(j.errors.consent).toBeTruthy();
  });
  test("rejects honeypot and too-fast submissions without claiming success", async ({ request }) => {
    const hp = await request.post("/api/inquiry", { headers: ip(), data: { ...base, website: "http://spam", startedAt: Date.now() - 10000 } });
    expect(hp.status()).toBe(400); expect((await hp.json()).ok).toBe(false);
    const fast = await request.post("/api/inquiry", { headers: ip(), data: { ...base, startedAt: Date.now() } });
    expect(fast.status()).toBe(400); expect((await fast.json()).error).toBe("timing");
  });
  test("rejects cross-origin posts and non-JSON", async ({ request }) => {
    expect((await request.post("/api/inquiry", { headers: { ...ip(), origin: "https://evil.example" }, data: base })).status()).toBe(403);
    expect((await request.post("/api/inquiry", { headers: { ...ip(), "content-type": "text/plain" }, data: "x" })).status()).toBe(415);
  });
  test("rate limits repeated submissions (429)", async ({ request }) => {
    const h = ip(); let last = 0;
    for (let i = 0; i < 26; i++) last = (await request.post("/api/inquiry", { headers: h, data: { ...base, email: "bad" } })).status();
    expect(last).toBe(429);
  });
  test("accepts markup-like text as plain data and stores it verbatim", async ({ request }) => {
    const msg = `<script>alert(1)</script> test message ${Date.now()}`;
    const r = await request.post("/api/inquiry", { headers: ip(), data: { ...base, message: msg, startedAt: Date.now() - 10000 } });
    expect(r.status()).toBe(201);
    expect(leads().some((l) => l.message === msg)).toBe(true);
  });
});

const sent = async (request: import("@playwright/test").APIRequestContext) => (await (await request.get("http://127.0.0.1:3299/_sent")).json()) as { service: string; target?: string; headers?: Record<string, string>; idempotencyKey?: string; body: Record<string, any> }[];

test("FormSubmit: posts every field with reply-to email, subject and reference", async ({ request }) => {
  const marker = `${Date.now()}`;
  const company = `FS Co ${marker}`;
  const r = await request.post("/api/inquiry", {
    headers: { "x-forwarded-for": `10.8.${Math.floor(Math.random() * 250)}.1` },
    data: { kind: "partnership", companyName: company, contactName: "Robin Vale", email: `robin.${marker}@example.com`, partnerType: "integrator", jobTitle: "Director", focus: "We integrate collaborative robots for packaging lines.", consent: true, startedAt: Date.now() - 10000 },
  });
  const j = await r.json();
  expect(r.status(), JSON.stringify(j)).toBe(201);
  const m = (await sent(request)).find((x) => x.service === "formsubmit" && x.body.Company === company)!;
  expect(m).toBeTruthy();
  expect(m.target).toBe("inbox@example.com");
  expect(m.body.email).toBe(`robin.${marker}@example.com`);
  expect(m.body.Reference).toBe(j.reference);
  expect(m.body._subject).toContain(j.reference);
  expect(m.body._subject).toContain("partnership inquiry");
  expect(m.body._url).toBe("http://localhost:3200/partners");
  expect(m.body._captcha).toBe("false");
  expect(m.headers?.origin).toBe("http://localhost:3200");
});

test.describe("email delivery (Resend mock)", () => {
  test("notifies the team with escaped fields and sends the sender a receipt that echoes nothing they typed", async ({ request }) => {
    const marker = `${Date.now()}`;
    const msg = `<b>bold</b> visit https://spam.example now ${marker}`;
    const r = await request.post("/api/inquiry", {
      headers: { "x-forwarded-for": `10.9.${Math.floor(Math.random() * 250)}.1` },
      data: { kind: "general", contactName: "Sam <img src=x> Rivera", email: `sam.${marker}@example.com`, message: msg, consent: true, startedAt: Date.now() - 10000 },
    });
    expect(r.status()).toBe(201);
    const { reference } = await r.json();
    const stored = leads().find((l) => l.message === msg);
    expect(stored).toBeTruthy();
    const mine = (await sent(request)).filter((m) => m.service === "resend" && m.idempotencyKey?.startsWith(stored.id));
    const notify = mine.find((m) => m.idempotencyKey === `${stored.id}-notify`)!;
    const confirm = mine.find((m) => m.idempotencyKey === `${stored.id}-confirm`)!;
    expect(notify.body.to).toEqual(["inbox@example.com"]);
    expect(notify.body.reply_to).toBe(`sam.${marker}@example.com`);
    expect(notify.body.html).toContain("&lt;b&gt;bold&lt;/b&gt;");
    expect(notify.body.html).not.toContain("<b>bold</b>");
    expect(notify.body.html).not.toContain("<img src=x>");
    expect(notify.body.text).toContain(msg);
    expect(confirm.body.to).toEqual([`sam.${marker}@example.com`]);
    expect(confirm.body.reply_to).toBe("inbox@example.com");
    const ref = stored.id.slice(0, 8).toUpperCase();
    if (reference) expect(reference).toBe(ref);
    expect(confirm.body.subject).toContain(ref);
    expect(confirm.body.text).toContain("Hi Sam,");
    for (const part of [confirm.body.html, confirm.body.text, confirm.body.subject]) {
      expect(part).not.toContain(marker);
      expect(part).not.toContain("spam.example");
      expect(part).not.toContain("<img");
    }
  });
});
