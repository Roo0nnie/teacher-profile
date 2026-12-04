import { expect, test } from "@playwright/test"

test.describe("home page", () => {
	test.beforeEach(async ({ page }) => {
		await page.goto("/")
	})

	test("displays the school name", async ({ page }) => {
		await expect(page.getByRole("heading", { level: 1, name: "AUREVIA" })).toBeVisible()
	})

	test("shows the welcome message", async ({ page }) => {
		await expect(
			page.getByRole("heading", { name: "A Warm Welcome to Our School Community" })
		).toBeVisible()
	})

	test("shows the school description", async ({ page }) => {
		await expect(page.getByText(/quality basic education/i)).toBeVisible()
	})

	test("links About Us to /about", async ({ page }) => {
		const about = page
			.getByRole("navigation", { name: "Primary" })
			.getByRole("link", { name: "About Us" })
		await expect(about).toBeVisible()
		await expect(about).toHaveAttribute("href", "/about")
	})
})
