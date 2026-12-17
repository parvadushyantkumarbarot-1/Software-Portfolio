import { test, expect } from "@playwright/test";

test.describe("smoke", () => {
  test("home page renders with no console errors and no photo", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(msg.text());
    });

    await page.goto("/");
    await expect(
      page.getByRole("heading", { level: 1, name: "Parva Barot" })
    ).toBeVisible();
    await expect(page.getByRole("img")).toHaveCount(0);
    expect(errors).toEqual([]);
  });

  test("navigation reaches the projects archive", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("link", { name: "Projects" }).first().click();
    await expect(page).toHaveURL(/\/projects$/);
    await expect(
      page.getByRole("heading", { level: 1, name: /honest status/i })
    ).toBeVisible();
  });

  test("project filter narrows the archive", async ({ page }) => {
    await page.goto("/projects");
    const initialCount = await page.locator("article").count();

    await page.getByRole("button", { name: "AI Infrastructure" }).click();
    const filteredCount = await page.locator("article").count();

    expect(filteredCount).toBeGreaterThan(0);
    expect(filteredCount).toBeLessThanOrEqual(initialCount);
  });

  test("a project case study links back to the archive and shows no fabricated Live badge", async ({
    page,
  }) => {
    await page.goto("/projects/rag-platform");
    await expect(
      page.getByRole("heading", { level: 1, name: "RAG Platform" })
    ).toBeVisible();
    await expect(page.getByText("IN DEVELOPMENT")).toBeVisible();
    await expect(page.getByText(/^live$/i)).toHaveCount(0);
  });

  test("the résumé projects are featured and open their case studies", async ({ page }) => {
    for (const title of [
      "AI Incident Investigation & Recovery Platform",
      "Multi-Tenant LLM Gateway & Usage Metering Platform",
    ]) {
      await page.goto("/");
      const card = page.getByRole("article").filter({
        has: page.getByRole("heading", { name: title, exact: true }),
      });
      await card.getByRole("link", { name: "View Case Study" }).click();
      await expect(page.getByRole("heading", { level: 1, name: title })).toBeVisible();
      await expect(page.getByRole("heading", { name: "Architecture overview" })).toBeVisible();
    }
  });

  test("updated pages fit the supported viewport widths", async ({ page }) => {
    for (const route of [
      "/", "/experience", "/skills", "/contact", "/resume", "/projects", "/systems",
      "/projects/ai-incident-investigation-recovery-platform",
      "/projects/multi-tenant-llm-gateway-usage-metering-platform",
    ]) {
      const response = await page.goto(route);
      expect(response?.ok(), route).toBe(true);
      await page.evaluate(() => document.fonts.ready);

      for (const width of [1440, 1024, 768, 430, 390]) {
        await page.setViewportSize({ width, height: 900 });
        await expect.poll(
          () => page.evaluate(() => document.documentElement.scrollWidth),
          { message: `${route} at ${width}px` }
        ).toBeLessThanOrEqual(width);
      }
    }
  });

  test("resume page offers a working preview and download", async ({
    page,
    request,
  }) => {
    await page.goto("/resume");
    await expect(page.getByText("Résumé file not configured")).toHaveCount(
      0
    );

    const downloadHref = await page
      .getByRole("link", { name: "Download PDF" })
      .getAttribute("href");
    expect(downloadHref).toBe("/resume/Parva_Barot_Software_Resume.pdf");

    const pdfResponse = await request.get(downloadHref!);
    expect(pdfResponse.status()).toBe(200);
    expect(pdfResponse.headers()["content-type"]).toBe("application/pdf");

    await page.getByRole("button", { name: "Preview Résumé" }).click();
    const dialog = page.getByRole("dialog", { name: "Résumé preview" });
    await expect(dialog).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(dialog).toHaveCount(0);
  });

  test("mobile nav drawer opens and closes with Escape", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await page.getByLabel("Open navigation menu").click();
    await expect(
      page.getByRole("dialog", { name: "Navigation menu" })
    ).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(
      page.getByRole("dialog", { name: "Navigation menu" })
    ).toHaveCount(0);
  });

  test("theme toggle switches the document theme", async ({ page }) => {
    await page.goto("/");
    const html = page.locator("html");
    await expect(html).toHaveAttribute("data-theme", "dark");
    await page.getByRole("button", { name: /switch to light theme/i }).click();
    await expect(html).toHaveAttribute("data-theme", "light");
  });
});
