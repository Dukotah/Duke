/** The printed sample: one sheet to a page, whatever the sheets come to say. */
import { test, expect } from "@playwright/test";

const pageCount = (pdf: Buffer) => (pdf.toString("latin1").match(/\/Type\s*\/Page\b(?!s)/g) ?? []).length;

test("prints on seven Letter pages, with room to spare", async ({ page }) => {
  await page.goto("/sample-plan");
  expect(pageCount(await page.pdf({ format: "Letter" }))).toBe(7);
  // Text a little larger than ours stands in for other printers and fonts.
  await page.addStyleTag({ content: "@media print { [data-sample-plan] { zoom: 1.06; } }" });
  expect(pageCount(await page.pdf({ format: "Letter" }))).toBe(7);
});
