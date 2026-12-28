import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const URL = "/tools/wisp-builder";
const tool = "[data-plan-tool]";

test("reads without JavaScript", async ({ browser, baseURL }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false, baseURL })).newPage();
  await page.goto(URL);
  await expect(page.locator("#build noscript p")).toBeVisible();
  await expect(page.getByText("Does every login that reaches client information").first()).toBeVisible();
  await expect(page.getByText("Read the whole sample plan")).toBeVisible();
});

test("works by keyboard, and Back goes back a step", async ({ page }) => {
  await page.goto(URL);
  const start = page.getByRole("button", { name: "Start my plan" });
  await start.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("heading", { name: "Your office", exact: true, level: 3 })).toBeFocused();
  await page.getByLabel("What is your office called?").fill("Example Tax");
  await page.getByRole("button", { name: "Next: Client information" }).press("Enter");
  await expect(page.getByRole("heading", { name: "Client information", exact: true, level: 3 })).toBeFocused();
  await page.goBack();
  await expect(page.getByLabel("What is your office called?")).toHaveValue("Example Tax");
  await page.goForward();
  await expect(page.getByRole("button", { name: "Step 2: Client information" })).toHaveAttribute("aria-current", "step");
});

test("keeps nothing unless asked, saves, reopens and erases", async ({ page }) => {
  const sent: string[] = [];
  page.on("request", (r) => sent.push(decodeURIComponent(`${r.url()} ${r.postData() ?? ""}`)));
  const stored = () => page.evaluate(() => JSON.stringify({ ...localStorage, ...sessionStorage }) + document.cookie + location.href);
  await page.goto(URL);
  await page.getByRole("button", { name: "Start my plan" }).click();
  await page.getByLabel("What is your office called?").fill("Quartzfern");
  expect(await stored()).not.toContain("Quartzfern");

  const [file] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Save my answers as a file" }).click()]);
  const path = await file.path();
  expect(JSON.parse(readFileSync(path, "utf8"))).toMatchObject({ trade: "tax", version: 1 });

  await page.getByLabel("Keep a draft on this device").check();
  expect(await stored()).toContain("Quartzfern");
  await page.reload();
  await page.getByRole("button", { name: "Carry on with it" }).click();
  await expect(page.getByLabel("What is your office called?")).toHaveValue("Quartzfern");

  await page.getByRole("button", { name: "Erase my answers" }).click();
  await expect(page.getByRole("button", { name: "No, keep it" })).toBeFocused();
  await page.getByRole("button", { name: "Yes, erase it" }).click();
  await expect(page.getByText("Your answers are erased")).toBeVisible();
  expect(await stored()).not.toContain("Quartzfern");

  const input = page.locator('#build input[type="file"]');
  await input.setInputFiles({ name: "cat.json", mimeType: "application/json", buffer: Buffer.from("{oops") });
  await expect(page.getByText("We couldn't read that file.")).toBeVisible();
  await input.setInputFiles(path);
  await expect(page.locator(tool)).toBeVisible();
  await expect(page.getByLabel("What is your office called?")).toHaveValue("Quartzfern");
  await expect(page.getByText(/Your answers are back/)).toBeVisible();

  await page.getByRole("button", { name: "Step 6: Review and download" }).click();
  const [word] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Download the plan for Word" }).click()]);
  expect(readFileSync(await word.path()).subarray(0, 2).toString()).toBe("PK");
  expect(sent.filter((s) => s.includes("Quartzfern"))).toEqual([]);
  // The counting script isn't on this server, so its events wait in this list.
  const events = await page.evaluate(() => JSON.stringify((window as unknown as { vaq?: unknown[] }).vaq ?? []));
  expect(events).not.toContain("Quartzfern");
  expect([...events.matchAll(/"name":"([^"]+)"/g)].map((m) => m[1]).filter((n) => !/^wisp_builder_(opened|downloaded)$/.test(n))).toEqual([]);
  console.log(events.slice(0, 600));
});
