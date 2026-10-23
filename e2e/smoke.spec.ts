import { expect, test } from "@playwright/test";

test.describe("smoke", () => {
  test("home carga y monta las secciones principales", async ({ page }) => {
    const pageErrors: string[] = [];
    page.on("pageerror", (error) => {
      pageErrors.push(error.message);
    });

    await page.goto("/");
    await expect(page).toHaveTitle(/Fravelz/i);

    await expect(page.locator("#main-content")).toBeVisible();
    await expect(page.locator("#pelicula")).toBeVisible();
    await expect(page.locator("#proyectos")).toBeAttached();
    await expect(page.locator("#conectar")).toBeAttached();

    expect(pageErrors, `Errores de página: ${pageErrors.join(" | ")}`).toEqual([]);
  });

  test("scroll avanza la película sin romper el documento", async ({ page }) => {
    await page.goto("/");

    const film = page.locator("#pelicula");
    await expect(film).toBeVisible();

    await page.evaluate(async () => {
      window.scrollTo({
        top: Math.min(window.innerHeight * 2, document.body.scrollHeight),
        behavior: "instant",
      });
      await new Promise((resolve) => requestAnimationFrame(() => resolve(undefined)));
    });

    await expect(page.locator("#main-content")).toBeVisible();
    await expect(film).toBeAttached();
  });
});
