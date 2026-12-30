/**
 * Service choices and the chat helper's error state. Every /api/contact call is
 * answered by the test, so nothing is emailed or saved.
 */
import { test, expect, type Page } from "@playwright/test";

async function mockContact(page: Page, statuses: (number | "offline")[]) {
  const bodies: Record<string, string>[] = [];
  await page.route("**/api/contact", async (route) => {
    bodies.push(route.request().postDataJSON());
    const next = statuses.shift() ?? 200;
    if (next === "offline") await route.abort();
    else await route.fulfill({ status: next, json: next === 200 ? { ok: true } : { error: "x" } });
  });
  return bodies;
}

async function openChat(page: Page) {
  await page.goto("/");
  // On phones the button shows once you scroll.
  await page.evaluate(() => window.scrollTo(0, 600));
  await page.getByRole("button", { name: "Open chat" }).click();
  return page.locator("#chat-panel");
}

test("chat offers a repair first and keeps website and security", async ({ page }) => {
  await mockContact(page, []);
  const chat = await openChat(page);
  const replies = chat.locator("[data-quick-reply]");
  await expect(replies.first()).toHaveText("Something is broken");
  await expect(replies.filter({ hasText: "Help with a security plan" })).toBeVisible();
});

for (const failure of [500, 429, "offline"] as const) {
  test(`chat shows an error, not Thanks, on ${failure}, then retries`, async ({ page }) => {
    const bodies = await mockContact(page, [failure, 200]);
    const chat = await openChat(page);
    await chat.getByRole("button", { name: "Help with a security plan" }).click();
    await chat.getByPlaceholder("Your name").fill("Test Person");
    await chat.getByPlaceholder("your@email.com").fill("visitor@example.com");
    const send = chat.getByRole("button", { name: "Submit contact details" });
    await send.click();

    await expect(chat.getByRole("alert")).toContainText("Message couldn't be sent");
    await expect(chat.getByText(/^Thanks Test/)).toHaveCount(0);
    await expect(chat.getByPlaceholder("your@email.com")).toHaveValue("visitor@example.com");

    await send.click();
    await expect(chat.getByText(/^Thanks Test Person\./)).toBeVisible();
    await expect(chat.getByRole("alert")).toHaveCount(0);
    expect(bodies).toHaveLength(2);
    expect(bodies[1]).toMatchObject({ service: "security-compliance", message: "Help with a security plan" });
  });
}

test("chat asks for a working email, keeps the keyboard's place, and passes on the phone number", async ({ page }) => {
  const bodies = await mockContact(page, [200]);
  const chat = await openChat(page);
  await page.keyboard.press("Tab"); // the close button
  await chat.getByRole("button", { name: "Something is broken" }).press("Enter");
  const name = chat.getByLabel("Your name");
  await expect(name).toBeFocused();

  await name.press("Enter");
  await expect(chat.getByRole("alert")).toHaveText(["Enter your name", "Enter your email"]);
  await expect(name).toBeFocused();

  await name.fill("Pat");
  await chat.getByLabel("Your email").fill("patexample");
  await chat.getByLabel("Your email").press("Enter");
  await expect(chat.getByRole("alert")).toHaveText(["Check the email address"]);
  await expect(chat.getByLabel("Your email")).toBeFocused();
  expect(bodies).toHaveLength(0);

  await chat.getByLabel("Your email").fill("pat@example.com");
  await chat.getByLabel("Your phone (optional)").fill("707 555 0100");
  await chat.getByRole("button", { name: "Submit contact details" }).click();
  await expect(chat.getByText(/^Thanks Pat\./)).toBeVisible();
  expect(bodies).toHaveLength(1);
  expect(bodies[0]).toMatchObject({ name: "Pat", email: "pat@example.com", phone: "707 555 0100", business: "Chat Widget" });

  await page.keyboard.press("Escape");
  await expect(chat).toHaveCount(0);
  await expect(page.getByRole("button", { name: "Open chat" })).toBeFocused();
});

async function failChat(page: Page) {
  const chat = page.locator("#chat-panel");
  await chat.getByRole("button", { name: "Help with a security plan" }).click();
  await chat.getByPlaceholder("Your name").fill("Test Person");
  await chat.getByPlaceholder("your@email.com").fill("visitor@example.com");
  await chat.getByRole("button", { name: "Submit contact details" }).click();
  await expect(chat.getByRole("alert")).toBeVisible();
}

for (const theme of ["dark", "light"] as const) {
  test(`chat error text is readable in the ${theme} theme`, async ({ page }) => {
    await page.addInitScript((t) => localStorage.setItem("cbt-theme", t), theme);
    await mockContact(page, [500]);
    await openChat(page);
    await failChat(page);
    // WCAG contrast of each paragraph against every background layered behind it.
    const ratios = await page.locator("#chat-panel [role=alert] p").evaluateAll((els) => {
      const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
      const paint = (layers: string[]) => {
        ctx.clearRect(0, 0, 1, 1);
        for (const c of layers) {
          ctx.fillStyle = c;
          ctx.fillRect(0, 0, 1, 1);
        }
        const [r, g, b] = [...ctx.getImageData(0, 0, 1, 1).data].map((v) => {
          const x = v / 255;
          return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
        });
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
      };
      return els.map((el) => {
        const behind: string[] = [];
        for (let n: Element | null = el; n; n = n.parentElement) behind.unshift(getComputedStyle(n).backgroundColor);
        const [hi, lo] = [paint(behind), paint([...behind, getComputedStyle(el).color])].sort((a, b) => b - a);
        return (hi + 0.05) / (lo + 0.05);
      });
    });
    expect(ratios).toHaveLength(2);
    for (const ratio of ratios) expect(ratio).toBeGreaterThanOrEqual(4.5);
  });
}

for (const [width, height] of [[390, 664], [360, 640], [320, 568], [667, 375], [1280, 720]]) {
  test(`chat fits a ${width}x${height} screen, also with the error`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await mockContact(page, [500]);
    const chat = await openChat(page);
    const close = chat.getByRole("button", { name: "Close chat" });
    const top = () => chat.evaluate((el) => el.getBoundingClientRect().top);

    await expect.poll(top).toBeGreaterThanOrEqual(0);
    await expect(close).toBeInViewport({ ratio: 1 });
    await failChat(page);
    await expect.poll(top).toBeGreaterThanOrEqual(0);
    await expect(close).toBeInViewport({ ratio: 1 });
    await close.click();
    await expect(chat).toHaveCount(0);
  });
}

test("booking sends the choice, the time and the details, then shows what was asked for", async ({ page }) => {
  const bodies = await mockContact(page, [200]);
  await page.goto("/schedule?utm_source=test-source");
  await expect(page.getByRole("radio", { name: /IT support/ })).toBeChecked();
  await expect(page.getByLabel("Day").locator("option")).toHaveCount(11);
  await page.getByLabel("Day").selectOption({ index: 1 });
  await page.getByLabel(/^Time/).selectOption("10:00 AM");
  await page.getByLabel("Your name").fill("Test Person");
  await page.getByLabel("Business name").fill("Test Office");
  await page.getByRole("textbox", { name: "Email" }).fill("visitor@example.com");
  await page.getByRole("button", { name: "Ask for this call" }).click();
  await expect(page.getByRole("heading", { name: "Request received" })).toBeFocused();
  expect(bodies[0]).toMatchObject({
    service: "IT Support & Setup",
    business: "Test Office",
    company_website: "",
    attribution: { source: "test-source", landingPath: "/schedule" },
  });
  expect(bodies[0].message).toMatch(/^Consultation Request\n[\s\S]*Time: 10:00 AM Pacific/);
});

test("booking points at what is missing, and keeps the answers when sending fails", async ({ page }) => {
  const bodies = await mockContact(page, [500, 200]);
  await page.goto("/schedule");
  const send = page.getByRole("button", { name: "Ask for this call" });
  await send.click();
  await expect(page.getByLabel("Your name")).toBeFocused();
  await expect(page.getByText("Enter your business name")).toBeVisible();
  expect(bodies).toHaveLength(0);

  await page.getByLabel("Your name").fill("Test Person");
  await page.getByLabel("Business name").fill("Test Office");
  await page.getByRole("textbox", { name: "Email" }).fill("visitor@example.com");
  await send.click();
  await expect(page.getByText("Your request wasn't sent")).toBeVisible();
  await expect(page.getByLabel("Business name")).toHaveValue("Test Office");
  await send.click();
  await expect(page.getByRole("heading", { name: "Request received" })).toBeVisible();
});

test("the old lead form leads to booking and keeps the ad link", async ({ page }) => {
  await page.goto("/get-started?utm_source=old-link");
  await expect(page).toHaveURL(/\/schedule\?utm_source=old-link$/);
});
