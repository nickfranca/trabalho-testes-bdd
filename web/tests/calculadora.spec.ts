import { test, expect } from "@playwright/test";

test.describe("Calculadora Web", () => {
  test("deve somar dois números corretamente", async ({ page }) => {
    await page.goto("/");
    await page.click("text=5");
    await page.click("text=+");
    await page.click("text=3");
    await page.click("text==");
    const result = await page.inputValue("input.display");
    expect(result).toBe("8");
  });

  test("deve subtrair corretamente", async ({ page }) => {
    await page.goto("/");
    await page.click("text=9");
    await page.click("text=-");
    await page.click("text=4");
    await page.click("text==");
    const result = await page.inputValue("input.display");
    expect(result).toBe("5");
  });

  test("deve multiplicar corretamente", async ({ page }) => {
    await page.goto("/");
    await page.click("text=6");
    await page.click("text=*");
    await page.click("text=7");
    await page.click("text==");
    const result = await page.inputValue("input.display");
    expect(result).toBe("42");
  });

  test("deve dividir corretamente", async ({ page }) => {
    await page.goto("/");
    await page.click("text=8");
    await page.click("text=/");
    await page.click("text=2");
    await page.click("text==");
    const result = await page.inputValue("input.display");
    expect(result).toBe("4");
  });
});
