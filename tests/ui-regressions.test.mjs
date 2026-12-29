import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { existsSync } from "node:fs";
import { readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { after, before, test } from "node:test";

const baseURL = new URL(process.env.KITEX_UI_URL ?? "http://127.0.0.1:3110");
assert.ok(["127.0.0.1", "localhost", "[::1]"].includes(baseURL.hostname), "Run these tests on a loopback server");
const require = createRequire(path.resolve(process.env.KITEX_TEST_TOOLS ?? ".", "package.json"));
const { chromium } = require("playwright-core");
const axe = require.resolve("axe-core/axe.min.js");

const routes = ["/", "/about", "/products", "/services", "/brands", "/contact", "/request-quote", "/privacy-policy", "/terms-and-conditions"];
const desktop = { width: 1440, height: 900 };
const mobile = { width: 390, height: 844 };
const narrow = { width: 320, height: 700 };
const testOptions = { timeout: 150_000 };
let browser;

before(async () => {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM_EXECUTABLE || undefined });
});

after(async () => browser?.close());

async function withPage(viewport, run, options = {}) {
  const context = await browser.newContext({
    baseURL: baseURL.origin,
    viewport,
    isMobile: viewport.width <= 390,
    hasTouch: viewport.width <= 390,
    ...options,
  });
  try {
    await run(await context.newPage());
  } finally {
    await context.close();
  }
}

async function go(page, route) {
  const response = await page.goto(route, { waitUntil: "domcontentloaded" });
  assert.equal(response.status(), 200, route);
  await page.locator("main h1").waitFor();
}

async function waitForValue(page, selector, value) {
  await page.waitForFunction(([selector, value]) => document.querySelector(selector)?.value === value, [selector, value]);
}

async function assertFocused(locator) {
  const handle = await locator.elementHandle();
  assert.ok(handle, "The focus target must exist");
  await locator.page().waitForFunction((element) => document.activeElement === element, handle);
  await handle.dispose();
}

test("all footer anchors and catalog quote links share category identifiers", testOptions, async () => {
  await withPage(desktop, async (page) => {
    await go(page, "/products");
    const footerLinks = page.locator('footer a[href^="/products#"]');
    const anchors = await footerLinks.evaluateAll((links) => links.map((link) => ({
      category: new URL(link.href).hash.slice(1),
      label: link.textContent.trim(),
    })));
    assert.equal(anchors.length, 10);

    for (const { category, label } of anchors) {
      const card = page.locator("#catalog [id=" + JSON.stringify(category) + "]");
      assert.equal(await card.count(), 1, category);
      assert.equal(await card.getByRole("link", { name: "Request Quote" }).getAttribute("href"), "/request-quote?category=" + category);
      await page.locator("footer").getByRole("link", { name: label, exact: true }).click();
      await page.waitForURL((url) => url.hash === "#" + category);
      await page.waitForFunction((id) => {
        const target = document.getElementById(id).getBoundingClientRect();
        return target.top >= document.querySelector("header").getBoundingClientRect().bottom && target.top < innerHeight;
      }, category);
    }

    const first = anchors[0];
    await page.locator("#" + first.category).getByRole("link", { name: "Request Quote" }).click();
    await waitForValue(page, "#productCategory", first.category);
    for (const { category } of anchors) {
      await go(page, "/request-quote?category=" + category);
      await waitForValue(page, "#productCategory", category);
    }

    await go(page, "/request-quote?category=" + encodeURIComponent(first.label));
    await waitForValue(page, "#productCategory", first.category);
    await go(page, "/request-quote?category=not-a-product-category");
    await waitForValue(page, "#productCategory", "");

    await go(page, "/");
    await page.locator('#product-categories a[href*="category="]').first().click();
    await waitForValue(page, "#productCategory", first.category);
  });
});

test("mobile navigation contains focus, handles Escape, and closes on navigation and resize", testOptions, async () => {
  await withPage(mobile, async (page) => {
    await go(page, "/");
    const trigger = page.locator('button[aria-controls="mobile-menu"]');
    await trigger.focus();
    await page.keyboard.press("Enter");
    const menu = page.getByRole("dialog", { name: "Site navigation" });
    const close = menu.getByRole("button", { name: "Close menu" });
    const first = menu.getByRole("link", { name: "KITEX TRADING Home" });
    const last = menu.getByRole("link", { name: "Request Quote" }).last();
    await assertFocused(close);
    assert.equal(await trigger.getAttribute("aria-expanded"), "true");
    await page.waitForFunction(() => getComputedStyle(document.body).overflow === "hidden");
    await page.keyboard.press("Shift+Tab");
    await assertFocused(first);
    await page.keyboard.press("Shift+Tab");
    await assertFocused(last);
    await page.keyboard.press("Tab");
    await assertFocused(first);
    await page.keyboard.press("Escape");
    await menu.waitFor({ state: "hidden" });
    await assertFocused(trigger);
    await page.waitForFunction(() => document.body.style.overflow !== "hidden");

    await trigger.tap();
    await menu.getByRole("link", { name: "Products" }).tap();
    await page.waitForURL("**/products");
    await menu.waitFor({ state: "hidden" });
    await trigger.tap();
    assert.equal(await menu.getByRole("link", { name: "Products" }).getAttribute("aria-current"), "page");
    await page.setViewportSize(desktop);
    await menu.waitFor({ state: "hidden" });
    await page.waitForFunction(() => document.body.style.overflow !== "hidden");
  });
});

test("floating controls clear the footer and RFQ, and the About link fits at 320 px", testOptions, async () => {
  await withPage(narrow, async (page) => {
    await go(page, "/");
    const whatsapp = page.locator('a.fixed[href^="https://wa.me/"]');
    const top = page.getByRole("button", { name: "Scroll to top of page" });
    await whatsapp.waitFor();
    await page.evaluate(() => window.scrollTo(0, 800));
    await top.waitFor();
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await whatsapp.waitFor({ state: "hidden" });
    await top.waitFor({ state: "hidden" });
    const privacy = page.getByRole("link", { name: "Privacy Policy" });
    assert.equal(await privacy.evaluate((link) => {
      const { x, y, width, height } = link.getBoundingClientRect();
      return document.elementFromPoint(x + width / 2, y + height / 2)?.closest("a") === link;
    }), true);

    await go(page, "/request-quote");
    await page.locator("#partDetails").scrollIntoViewIfNeeded();
    await whatsapp.waitFor({ state: "hidden" });
    await top.waitFor({ state: "hidden" });

    await go(page, "/about");
    const cta = page.getByRole("link", { name: "Learn More About Our Products" });
    const bounds = await cta.boundingBox();
    assert.ok(bounds.x >= 0 && bounds.x + bounds.width <= narrow.width, JSON.stringify(bounds));
    await cta.tap();
    await page.waitForURL("**/products");
  });
});

test("RFQ labels, validation, and focus work for failed and successful submissions", testOptions, async () => {
  await withPage(desktop, async (page) => {
    const submitted = [];
    await page.route("**/api/rfq", async (route) => {
      submitted.push(route.request().postDataJSON());
      const success = submitted.length > 1;
      await route.fulfill({
        status: success ? 200 : 500,
        json: { success, message: success ? "Request submitted." : "The local mail test rejected delivery." },
      });
    });

    await go(page, "/request-quote?category=belts");
    const name = page.getByLabel("Full Name");
    const email = page.getByLabel("Work Email");
    const details = page.getByLabel("Additional Requirements & Part Details");
    const submit = page.getByRole("button", { name: "Submit Request for Quote" });

    await submit.click();
    await assertFocused(name);
    assert.equal(await name.getAttribute("aria-describedby"), "name-error");
    assert.equal(await details.getAttribute("aria-describedby"), "partDetails-error");
    assert.ok(await page.locator("#partDetails-error").isVisible());

    await name.fill("UI Regression");
    await email.fill("invalid");
    await details.fill("Test details");
    await submit.click();
    await assertFocused(email);
    assert.equal(await email.getAttribute("aria-invalid"), "true");
    assert.equal(submitted.length, 0);

    await email.fill("ui-test@example.test");
    await details.fill("   ");
    await submit.click();
    await assertFocused(details);
    assert.equal(await page.locator("#partDetails-error").innerText(), "Please enter your spare parts details or additional requirements.");
    assert.equal(submitted.length, 0);

    await details.fill("Test details");
    await submit.click();
    const error = page.getByRole("group", { name: "The local mail test rejected delivery." });
    await assertFocused(error);
    assert.equal(await details.inputValue(), "Test details");

    await submit.click();
    await assertFocused(page.getByRole("heading", { name: "Thank you" }));
    assert.equal(submitted[0].productCategory, "Belts");
    await page.getByRole("button", { name: "Submit Another Inquiry" }).click();
    await assertFocused(name);
    assert.equal(await name.inputValue(), "");
    assert.equal(await page.getByLabel("Product Category").inputValue(), "");
  });
});

test("scrolling and floating actions respect reduced motion", testOptions, async () => {
  for (const reducedMotion of ["no-preference", "reduce"]) {
    await withPage(desktop, async (page) => {
      await page.addInitScript(() => {
        const scrollTo = window.scrollTo.bind(window);
        window.scrollTo = (...args) => {
          window.lastScrollOptions = args[0];
          scrollTo(...args);
        };
      });
      await go(page, "/");
      const whatsapp = page.locator('a.fixed[href^="https://wa.me/"]');
      await whatsapp.waitFor();
      assert.equal(await whatsapp.evaluate((nav) => getComputedStyle(nav).animationName), "none");
      await page.evaluate(() => window.scrollTo(0, 850));
      const top = page.getByRole("button", { name: "Scroll to top of page" });
      await top.waitFor();
      assert.equal(await top.locator("svg").evaluate((icon) => getComputedStyle(icon).animationName), "none");
      await top.click();
      await page.waitForFunction(() => window.scrollY === 0);
      assert.equal(await page.evaluate(() => window.lastScrollOptions.behavior), reducedMotion === "reduce" ? "auto" : "smooth");
      await assertFocused(page.locator("main"));
      if (reducedMotion === "reduce") {
        assert.equal(await whatsapp.evaluate((nav) => getComputedStyle(nav).transitionDuration), "0s");
      }
    }, { reducedMotion });
  }
});

async function assertAxe(page, rules, description) {
  await page.addScriptTag({ path: axe });
  const failures = await page.evaluate(async (values) => {
    const report = await window.axe.run({ runOnly: { type: "rule", values } });
    return report.violations.map(({ id, nodes }) => ({ id, nodes: nodes.map(({ target, failureSummary }) => ({ target, failureSummary })) }));
  }, rules);
  assert.deepEqual(failures, [], description + ": " + JSON.stringify(failures));
}

test("axe passes the affected contrast, dialog name and form label rules", { timeout: 240_000 }, async () => {
  await Promise.all([desktop, mobile].map((viewport) =>
    withPage(viewport, async (page) => {
      for (const route of routes) {
        await go(page, route);
        await page.evaluate(async () => {
          await document.fonts.ready;
          const delay = (duration) => new Promise((resolve) => setTimeout(resolve, duration));
          for (let offset = 0; offset < document.documentElement.scrollHeight; offset += Math.floor(innerHeight * 0.6)) {
            window.scrollTo({ top: offset, behavior: "instant" });
            await delay(55);
          }
          await delay(800);
          window.scrollTo({ top: 0, behavior: "instant" });
        });
        await assertAxe(page, ["color-contrast", "label"], viewport.width + " " + route);
      }

      if (viewport === mobile) {
        await go(page, "/");
        await page.getByRole("button", { name: "Open menu" }).tap();
        await page.getByRole("dialog", { name: "Site navigation" }).waitFor();
        await assertAxe(page, ["aria-dialog-name", "color-contrast"], "open mobile navigation");
      }
    }, { reducedMotion: "reduce" })
  ));
});

const smtpDirectory = process.env.KITEX_SMTP_TEST_DIR;

test("the real RFQ route sends the category label to the local SMTP sink", {
  ...testOptions,
  skip: !smtpDirectory && "Requires the loopback SMTP sink and matching application configuration",
}, async () => {
  const captureFile = path.join(smtpDirectory, "smtp-captures.jsonl");
  const rejectFile = path.join(smtpDirectory, "reject-recipient");
  assert.ok(existsSync(path.join(smtpDirectory, "local-smtp.crt")), "Use the local test SMTP fixture");
  const email = "ui-regression-" + Date.now() + "@example.test";

  await withPage(desktop, async (page) => {
    await go(page, "/request-quote?category=belts");
    await page.getByLabel("Full Name").fill("Loopback RFQ test");
    await page.getByLabel("Work Email").fill(email);
    await page.getByLabel("Additional Requirements & Part Details").fill("Test of safe <email> rendering");

    const submit = page.getByRole("button", { name: "Submit Request for Quote" });
    const send = async () => {
      const request = page.waitForResponse((response) => new URL(response.url()).pathname === "/api/rfq" && response.request().method() === "POST");
      await submit.click();
      return (await request).status();
    };

    await writeFile(rejectFile, "");
    try {
      assert.equal(await send(), 500);
      await assertFocused(page.getByRole("group", { name: /Unable to submit your quotation request/ }));
    } finally {
      await rm(rejectFile, { force: true });
    }

    assert.equal(await send(), 200);
    await assertFocused(page.getByRole("heading", { name: "Thank you" }));
    const records = (await readFile(captureFile, "utf8")).trim().split("\n").map((record) => JSON.parse(record));
    const matches = records.filter((record) => record.replyTo === email);
    assert.equal(matches.length, 1);
    assert.equal(matches[0].authenticated, true);
    assert.match(matches[0].tls, /^TLSv1\.[23]$/);
    assert.match(matches[0].text, /Category: Belts/);
    assert.match(matches[0].html, /safe &lt;email&gt; rendering/);
  });
});
