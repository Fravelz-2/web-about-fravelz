import { expect, test } from "@playwright/test";

const pages = [
  { path: "/proyectos", anchor: "#proyectos", label: "Proyectos" },
  { path: "/valores", anchor: "#valores", label: "Valores" },
  { path: "/conectar", anchor: "#conectar", label: "Conectar" },
  { path: "/vida", anchor: "#vida", label: "Vida" },
] as const;

test.describe("smoke", () => {
  test("home (/) muestra las herramientas", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("#main-content")).toBeVisible();
    await expect(
      page.locator("#main-content").getByRole("navigation", { name: "Herramientas" }),
    ).toBeVisible();
    await expect(page.locator("#vida")).toHaveCount(0);
  });

  test("home (/) muestra las fases entre la imagen y su cuenta regresiva", async ({
    page,
  }) => {
    await page.goto("/");
    const order = await page.evaluate(() =>
      ["inicio", "fases", "countdowns"].map((id) => {
        const el = document.getElementById(id);
        return el ? el.getBoundingClientRect().top + window.scrollY : -1;
      }),
    );
    expect(order.every((top) => top >= 0)).toBe(true);
    expect(order[0]).toBeLessThan(order[1]!);
    expect(order[1]).toBeLessThan(order[2]!);
  });

  test("/fases redirige a /", async ({ page }) => {
    await page.goto("/fases");
    await expect(page).toHaveURL(/\/$/);
  });

  for (const { path, anchor, label } of pages) {
    test(`${path} carga solo su sección y marca el menú`, async ({ page }) => {
      const pageErrors: string[] = [];
      page.on("pageerror", (error) => {
        pageErrors.push(error.message);
      });

      await page.goto(path);
      await expect(page.locator("#main-content")).toBeVisible();
      await expect(page.locator(anchor).first()).toBeAttached();

      // Solo esta sección: las demás páginas no están montadas aquí.
      for (const other of pages) {
        if (other.path === path) continue;
        await expect(page.locator(`main ${other.anchor}`)).toHaveCount(0);
      }

      const current = page.locator('nav[aria-label="Secciones"] a[aria-current="page"]');
      await expect(current).toHaveText(label);

      expect(pageErrors, `Errores de página: ${pageErrors.join(" | ")}`).toEqual([]);
    });
  }

  test("el menú navega entre páginas sin recargar el documento", async ({ page }) => {
    await page.goto("/vida");
    await page
      .locator('nav[aria-label="Secciones"]')
      .getByRole("link", { name: "Valores" })
      .click();
    await expect(page).toHaveURL(/\/valores$/);
    await expect(page.locator("#valores")).toBeVisible();
    await expect(page.locator("#vida")).toHaveCount(0);
  });

  test("/perfil y /pelicula redirigen a /vida", async ({ page }) => {
    await page.goto("/perfil");
    await expect(page).toHaveURL(/\/vida$/);
    await page.goto("/pelicula");
    await expect(page).toHaveURL(/\/vida$/);
  });

  test("scroll avanza la película sin romper el documento", async ({ page }) => {
    await page.goto("/vida");

    const film = page.locator("#vida");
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
