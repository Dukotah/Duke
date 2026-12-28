import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const URL = "/tools/wisp-builder";
const tool = "[data-plan-tool]";

test("reads without JavaScript", async ({ browser, baseURL }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false, baseURL })).newPage();
  await page.goto(URL);
  await expect(page.locator("#build noscript p")).toBeVisible();
  await expect(page.getByText("Every login to client information asks for a code").first()).toBeVisible();
  await expect(page.getByText("Read the whole sample plan")).toBeVisible();
});

test("works by keyboard, Back goes back a screen, and skipping everything still gives a plan", async ({ page }) => {
  await page.goto(URL);
  const heading = (name: string) => page.locator(tool).getByRole("heading", { name, exact: true, level: 3 });
  await page.getByRole("button", { name: "Next", exact: true }).press("Enter");
  await expect(heading("Your files and programs")).toBeFocused();
  await page.goBack();
  await expect(heading("About your office")).toBeFocused();
  await page.goForward();
  await page.getByRole("button", { name: "Next", exact: true }).press("Enter");
  await expect(heading("Tick what's already true today")).toBeFocused();
  // Nothing is ever ticked for them.
  await expect(page.locator(tool).getByRole("checkbox", { checked: true })).toHaveCount(0);
  await page.getByRole("button", { name: "Show my plan" }).press("Enter");
  await expect(heading("Your draft plan is ready")).toBeFocused();
  await expect(page.locator(tool).getByText("Do these three first")).toBeVisible();
});

test("brings answers from the short check only when asked", async ({ page }) => {
  await page.goto(URL);
  await expect(page.getByText("You took the short check")).toHaveCount(0);
  await page.evaluate(() => sessionStorage.setItem("cbt_wisp_check", JSON.stringify({ size: "solo", under5k: "yes", answers: { second_step: "yes", training: "no" } })));
  await page.reload();
  await expect(page.getByLabel("Just me")).not.toBeChecked();
  await page.getByRole("button", { name: "Yes, use them" }).click();
  await expect(page.getByLabel("Just me")).toBeChecked();
  await expect(page.getByLabel("Fewer than 5,000")).toBeChecked();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await page.getByRole("button", { name: "Next", exact: true }).click();
  await expect(page.locator(tool).getByRole("checkbox", { checked: true })).toHaveCount(1);
});

test("keeps nothing unless asked, saves, reopens and erases", async ({ page }) => {
  const sent: string[] = [];
  page.on("request", (r) => sent.push(decodeURIComponent(`${r.url()} ${r.postData() ?? ""}`)));
  const stored = () => page.evaluate(() => JSON.stringify({ ...localStorage, ...sessionStorage }) + document.cookie + location.href);
  const toPlan = async () => {
    for (const name of ["Next", "Next", "Show my plan"]) await page.getByRole("button", { name, exact: true }).click();
  };
  const officeName = async (value: string) => {
    await page.getByRole("button", { name: "Change my answers" }).click();
    await expect(page.getByLabel(/^Office name/)).toHaveValue(value);
    await toPlan();
  };
  await page.goto(URL);
  await page.getByLabel(/^Office name/).fill("Quartzfern");
  await toPlan();
  expect(await stored()).not.toContain("Quartzfern");

  const [file] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Save my answers as a file" }).click()]);
  const path = await file.path();
  expect(JSON.parse(readFileSync(path, "utf8"))).toMatchObject({ trade: "tax", version: 2 });

  await page.getByLabel("Keep a draft on this device").check();
  expect(await stored()).toContain("Quartzfern");
  await page.reload();
  await page.getByRole("button", { name: "Open it" }).click();
  await officeName("Quartzfern");

  await page.getByRole("button", { name: "Erase my answers" }).click();
  await expect(page.getByRole("button", { name: "No, keep it" })).toBeFocused();
  await page.getByRole("button", { name: "Yes, erase it" }).click();
  await expect(page.getByText("Your answers are erased")).toBeVisible();
  expect(await stored()).not.toContain("Quartzfern");

  const input = page.locator('#build input[type="file"]');
  await input.setInputFiles({ name: "cat.json", mimeType: "application/json", buffer: Buffer.from("{oops") });
  await expect(page.getByText("We couldn't read that file.")).toBeVisible();
  // A file as the first version wrote it.
  const old = JSON.parse(readFileSync(path, "utf8"));
  old.version = 1;
  for (const key of ["assumed", "pace", "from"]) delete old.answers[key];
  await input.setInputFiles({ name: "old.json", mimeType: "application/json", buffer: Buffer.from(JSON.stringify(old)) });
  await expect(page.getByText(/Your answers are back/)).toBeVisible();
  await expect(page.getByText(/We left out/)).toHaveCount(0);
  await officeName("Quartzfern");

  // More detail is optional, starts closed, and changes the plan.
  await page.getByText("Add more detail, if you want to").click();
  await page.getByRole("button", { name: /^Client information/ }).click();
  await page.getByLabel("How long do you keep client files?").fill("four years");
  await page.getByRole("button", { name: "Done, back to my plan" }).click();
  await page.getByText("Read it here first").click();
  await expect(page.locator(tool).getByText("We keep client files four years.").first()).toBeVisible();

  const [word] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Download my plan" }).click()]);
  expect(readFileSync(await word.path()).subarray(0, 2).toString()).toBe("PK");
  expect(sent.filter((s) => s.includes("Quartzfern"))).toEqual([]);
  // The counting script isn't on this server, so its events wait in this list.
  const events = await page.evaluate(() => JSON.stringify((window as unknown as { vaq?: unknown[] }).vaq ?? []));
  expect(events).not.toContain("Quartzfern");
  expect([...events.matchAll(/"name":"([^"]+)"/g)].map((m) => m[1]).filter((n) => !/^wisp_builder_(opened|downloaded)$/.test(n))).toEqual([]);
});
