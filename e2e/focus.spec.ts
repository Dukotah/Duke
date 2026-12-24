/** WCAG 2.4.11: the fixed bars never fully cover the item that has keyboard focus. */
import { test, expect } from "@playwright/test";

for (const width of [390, 1280]) {
  for (const path of ["/", "/schedule", "/tools/wisp", "/tax-security", "/sample-plan"]) {
    test(`${path} at ${width}px keeps every focused item in view, forwards and back`, async ({ page }) => {
      test.setTimeout(90_000);
      await page.setViewportSize({ width, height: 700 });
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path);
      for (const key of ["Tab", "Shift+Tab"]) {
        const covered: string[] = [];
        for (let i = 0; i < 150; i++) {
          await page.keyboard.press(key);
          const stop = await page.evaluate(() => {
            const el = document.activeElement as HTMLElement | null;
            if (!el || el === document.body) return null;
            const seen = [...el.getClientRects()].some((r) =>
              [0.1, 0.5, 0.9].some((x) => [0.1, 0.5, 0.9].some((y) => {
                const top = document.elementFromPoint(r.x + r.width * x, r.y + r.height * y);
                return !!top && (el.contains(top) || !!top.closest("label")?.contains(el));
              })),
            );
            return { seen, name: `${el.tagName} ${el.id || el.textContent?.trim().slice(0, 40)}` };
          });
          if (!stop) break;
          if (!stop.seen) covered.push(stop.name);
        }
        expect(covered, key).toEqual([]);
      }
    });
  }
}
