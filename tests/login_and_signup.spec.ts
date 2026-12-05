import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("basic test", async ({ page }) => {
  await page.waitForTimeout(5000);
  await expect(
    page.getByRole("heading", {
      name: "Stay organized and in control of your job hunt",
    }),
  ).toBeVisible({ timeout: 5000 });
});

test("signup form validation errors", async ({ page }) => {
  const form = page.locator("form");

  await page.getByRole("button", { name: "Get Started" }).click();

  await form.getByRole("button", { name: "Create account" }).click();

  await expect(form.getByText("Name is required")).toBeVisible();
  await expect(form.getByText("Email is required")).toBeVisible();
  await expect(form.getByText("Password is required")).toBeVisible();

  await form.locator('input[name="name"]').fill("jane!");
  await form.getByRole("button", { name: "Create account" }).click();
  await expect(
    form.getByText("Use letters, numbers, and spaces only"),
  ).toBeVisible();

  await form.locator('input[name="name"]').fill("Jane Doe");
  await form.locator('input[name="email"]').fill("invalid-email");
  await form.getByRole("button", { name: "Create account" }).click();
  await expect(form.getByText("Enter a valid email address")).toBeVisible();

  await form.locator('input[name="email"]').fill("jane@example.com");
  await form.locator('input[name="password"]').fill("123");
  await form.getByRole("button", { name: "Create account" }).click();
  await expect(
    form.getByText("Password must be at least 6 characters"),
  ).toBeVisible();
});

test("login form validation errors", async ({ page }) => {
  const form = page.locator("form");

  await page.getByRole("button", { name: "Get Started" }).click();

  await page.getByRole("button", { name: "Sign in" }).click();

  await form.getByRole("button", { name: "Sign in" }).click();

  await expect(form.getByText("Email is required")).toBeVisible();
  await expect(form.getByText("Password is required")).toBeVisible();

  await form.locator('input[name="email"]').fill("email@test.com");
  await form.locator('input[name="password"]').fill("password");
  await form.getByRole("button", { name: "Sign in" }).click();

  await expect(form).toBeVisible();
});
