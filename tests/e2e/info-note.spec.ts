import { expect, test, type Page } from '@playwright/test'
import { fixtures, serveRelay } from './relay'
import { en } from '../../src/i18n/en'

/**
 * The "i" beside the ticket figures, read as a pointer and as a finger.
 *
 * A pointer hovers, a finger cannot: the note has to open both ways, stay
 * inside a phone's screen, and close when the reader touches elsewhere.
 */
const events = fixtures()
const SHOTS = process.env.E2E_SHOTS_DIR

async function open(page: Page) {
  await serveRelay(page, events)
  await page.goto('/')
  await expect(page.locator('.b-kpi strong').first()).not.toBeEmpty()
}

const marks = (page: Page) => page.getByRole('button', { name: en.info.ticketLabel })

test.describe('the ticket note, with a pointer', () => {
  test('opens on hover', async ({ page }) => {
    // Arrange
    await open(page)
    const note = page.getByRole('tooltip').filter({ hasText: en.info.ticketNote }).first()
    await expect(note).toBeHidden()

    // Act
    await marks(page).first().hover()

    // Assert
    await expect(note).toBeVisible()
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/desktop.png` })
  })
})

test.describe('the ticket note, on a phone', () => {
  test.use({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })

  test('opens on a tap, stays on screen, and closes on a tap elsewhere', async ({
    page,
  }) => {
    // Arrange
    await open(page)
    const mark = marks(page).last()
    await mark.scrollIntoViewIfNeeded()
    const note = page.locator('.b-info', { has: mark }).getByRole('tooltip')

    // Act
    await mark.tap()

    // Assert
    await expect(note).toBeVisible()
    const box = (await note.boundingBox())!
    expect(box.x).toBeGreaterThanOrEqual(0)
    expect(box.x + box.width).toBeLessThanOrEqual(390)
    if (SHOTS) await page.screenshot({ path: `${SHOTS}/phone.png` })

    await page.locator('.b-section-head').first().tap()
    await expect(note).toBeHidden()
  })
})
