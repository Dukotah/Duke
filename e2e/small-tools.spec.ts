import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

const tool = "[data-plan-tool]";
const small = ["/tools/5000-client-count", "/tools/vendor-security-letter", "/tools/fix-my-setup"];

test("the small tools read without JavaScript", async ({ browser, baseURL }) => {
  const page = await (await browser.newContext({ javaScriptEnabled: false, baseURL })).newPage();
  const has = ["Putting your risk assessment in writing", "Which client information do you receive or keep", "Under “How you sign in to Google,”"];
  for (const [i, path] of small.entries()) {
    await page.goto(path);
    await expect(page.locator("h1")).toHaveCount(1);
    expect(await page.locator("main").textContent()).toContain(has[i]);
  }
});

test("the count goes to the builder only when the visitor says so", async ({ page }) => {
  await page.goto(small[0]);
  await page.getByLabel("Individual clients this year").fill("500");
  await page.getByLabel("Children and other dependents").fill("610");
  await page.getByRole("link", { name: "Use this in my security plan" }).click();
  await expect(page).toHaveURL(/wisp-builder$/);
  await expect(page.getByLabel("Fewer than 5,000")).not.toBeChecked();
  await page.getByRole("button", { name: "Yes, use them" }).click();
  await expect(page.getByLabel("Fewer than 5,000")).toBeChecked();
  expect(await page.evaluate(() => sessionStorage.getItem("cbt_plan_carry"))).toBeNull();
});

test("the setup goes to the builder, shows its steps, and the folder downloads", async ({ page }) => {
  const sent: string[] = [];
  page.on("request", (r) => sent.push(decodeURIComponent(`${r.url()} ${r.postData() ?? ""}`)));
  await page.goto(small[2]);
  await page.getByLabel("Tax software", { exact: true }).selectOption("drake");
  await page.getByRole("link", { name: "Put these in my security plan" }).click();
  await page.getByRole("button", { name: "Yes, use them" }).click();
  await page.getByLabel(/^Office name/).fill("Quartzfern");
  for (const name of ["Next", "Next", "Show my plan"]) await page.getByRole("button", { name, exact: true }).click();
  await page.locator(tool).locator("summary", { hasText: "Steps for Drake Tax" }).first().click();
  await expect(page.locator(tool).getByText("Make sure nobody has the second step turned off").first()).toBeVisible();
  const [folder] = await Promise.all([page.waitForEvent("download"), page.getByRole("button", { name: "Get the full folder" }).click()]);
  expect(folder.suggestedFilename()).toMatch(/^security-folder-\d{4}-\d\d-\d\d\.zip$/);
  expect(readFileSync(await folder.path()).toString("latin1")).toContain("monthly-check-log.docx");
  expect(sent.filter((s) => s.includes("Quartzfern"))).toEqual([]);
});
