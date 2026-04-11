import { test, expect } from '@playwright/test'

/**
 * Onboarding flow — interactive credential entry.
 *
 * Credentials are NOT hardcoded. The test pauses at each sensitive
 * step so you can type them manually in the browser window.
 *
 * Run with:  pnpm test:e2e --headed
 */

test.describe('Onboarding', () => {
  test('full login flow: Steam login → Steam Guard → API key → library', async ({ page }) => {
    await page.goto('/')

    // ── Step 1: Login ────────────────────────────────────────────────────────
    await expect(page.locator('form')).toBeVisible()

    // Pause: type your Steam username and password, then click "Sign In"
    await page.pause()

    // After you submit, we either land on Steam Guard or go straight to library.
    // Wait for either outcome (max 60 s — enough for SteamCMD to respond).
    const destination = await Promise.race([
      page.waitForURL('**/onboarding/steam-guard', { timeout: 60_000 }).then(() => 'guard'),
      page.waitForURL('**/library',               { timeout: 60_000 }).then(() => 'library'),
    ])

    if (destination === 'library') {
      // No Steam Guard required — we're done
      await expect(page.locator('.grid, .list')).toBeVisible()
      return
    }

    // ── Step 2: Steam Guard ──────────────────────────────────────────────────
    await expect(page.locator('.code-input')).toBeVisible()

    // Pause: type the 5-char Steam Guard code, then click "Confirm"
    await page.pause()

    await page.waitForURL('**/onboarding/api-key', { timeout: 60_000 })

    // ── Step 3: API Key ──────────────────────────────────────────────────────
    await expect(page.locator('input[autocomplete="off"]')).toBeVisible()

    // Pause: paste your Steam Web API key, then click "Verify"
    await page.pause()

    await page.waitForURL('**/library', { timeout: 30_000 })

    // ── Library loaded ───────────────────────────────────────────────────────
    await expect(page.locator('.grid')).toBeVisible()
  })
})
