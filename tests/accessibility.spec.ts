import { test, expect } from '@playwright/test'
import { writeFile } from 'node:fs/promises'
import AxeBuilder from '@axe-core/playwright'

for (const width of [320, 768, 1280]) {
  test(`WCAG A/AA automated scan and reflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    await expect(page.locator('body')).toHaveCSS('color', 'rgb(245, 247, 250)')
    await page.evaluate(() => document.fonts.ready)
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze()
    await writeFile(`test-results/axe-${width}.json`, JSON.stringify(results, null, 2))
    await test.info().attach('axe-results', {
      body: JSON.stringify(results, null, 2),
      contentType: 'application/json',
    })
    await page.locator('#accessibility').scrollIntoViewIfNeeded()
    await page.screenshot({ path: `test-results/accessibility-${width}.png` })
    expect(results.violations).toEqual([])
    expect(await page.evaluate(() => document.documentElement.scrollWidth))
      .toBeLessThanOrEqual(width)
  })
}

test('keyboard skip link moves focus to main and then its first link', async ({ page }) => {
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  await page.keyboard.press('Enter')
  await expect(page.getByRole('main')).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Explore' })).toBeFocused()
})

for (const width of [320, 1280]) {
  test(`keyboard links remain visible at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 })
    await page.goto('/')
    const links = page.locator('a[href]')
    for (let index = 0; index < await links.count(); index++) {
      await page.keyboard.press('Tab')
      const focused = page.locator(':focus')
      await expect(focused).toHaveCount(1)
      const state = await focused.evaluate((element) => {
        const style = getComputedStyle(element)
        const box = element.getBoundingClientRect()
        const header = document.querySelector('header')!
        return {
          outline: style.outlineStyle,
          width: parseFloat(style.outlineWidth),
          top: box.top,
          bottom: box.bottom,
          headerBottom: header.getBoundingClientRect().bottom,
          fixedHeader: getComputedStyle(header).position === 'fixed',
          insideHeader: header.contains(element),
          skip: element.classList.contains('skip-link'),
        }
      })
      expect(state.outline).not.toBe('none')
      expect(state.width).toBeGreaterThanOrEqual(2)
      if (state.fixedHeader && !state.insideHeader && !state.skip) {
        expect(state.top).toBeGreaterThanOrEqual(state.headerBottom)
      }
      expect(state.bottom).toBeLessThanOrEqual(900)
    }
  })
}

test('200% text resizing and WCAG text spacing preserve reflow', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 900 })
  await page.goto('/')
  await page.addStyleTag({ content: `
    html { font-size: 200% !important; }
    * { line-height: 1.5 !important; letter-spacing: 0.12em !important; word-spacing: 0.16em !important; }
    p { margin-bottom: 2em !important; }
  ` })
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320)
})

test('navigation targets exist and project contact has a usable email address', async ({ page }) => {
  await page.goto('/')
  for (const href of await page.locator('a[href^="#"]').evaluateAll((links) =>
    links.map((link) => link.getAttribute('href')!))) {
    await expect(page.locator(href)).toHaveCount(1)
  }
  await expect(page.getByRole('link', { name: 'Discuss your project' }))
    .toHaveAttribute('href', /^mailto:[^?]+@[^?]+\?subject=/)
})


test('reduced motion preference disables smooth scrolling', async ({ page }) => {
  await page.goto('/')
  expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe('auto')
})

test('forced colors retains a visible keyboard focus outline', async ({ page }) => {
  await page.emulateMedia({ forcedColors: 'active' })
  await page.goto('/')
  await page.keyboard.press('Tab')
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused()
  expect(await page.locator(':focus').evaluate((element) => getComputedStyle(element).outlineStyle)).toBe('solid')
})


test('album links announce each artist and title once and identify their destination', async ({ page }) => {
  await page.goto('/')
  const albums = [
    ['Himsa', 'Hail Horror'],
    ['Warrel Dane', 'Praises to the War Machine'],
    ['God Forbid', 'Equilibrium'],
    ['Ghost Ship Octavius', 'Ghost Ship Octavius'],
    ['Ghost Ship Octavius', 'Delirium'],
  ]
  for (const [index, [artist, title]] of albums.entries()) {
    const credit = index < 3
      ? 'Guitar · Songwriting · Composition'
      : 'Guitar · Songwriting · Composition · Production'
    const link = page.getByRole('link', {
      name: `${artist} ${title} ${credit} on Spotify (opens in a new tab)`,
      exact: true,
    })
    await expect(link).toHaveCount(1)
    await expect(link).toHaveAttribute('href', /^https:\/\/open\.spotify\.com\/album\//)
    await expect(link.getByRole('img')).toHaveCount(0)
    await expect(link.getByRole('heading', { name: title, exact: true })).toBeVisible()
  }
})


test('album focus uses one outline around the complete card', async ({ page }) => {
  await page.goto('/')
  const card = page.locator('.music__release-card--linked').nth(1)
  await card.focus()
  await expect(card).toBeFocused()
  await expect(card).toHaveCSS('outline-style', 'solid')
  await expect(card.locator('.music__release-artwork')).toHaveCSS('outline-style', 'none')
  const extraSpace = await card.evaluate((element) => {
    const cardBox = element.getBoundingClientRect()
    const copyBox = element.querySelector('.music__release-copy')!.getBoundingClientRect()
    return cardBox.bottom - copyBox.bottom
  })
  expect(Math.abs(extraSpace)).toBeLessThanOrEqual(1)
})


test('every new-tab link includes an explicit warning in its accessible name', async ({ page }) => {
  await page.goto('/')
  const links = page.locator('a[target="_blank"]')
  expect(await links.count()).toBeGreaterThan(0)
  for (const link of await links.all()) {
    await expect(link).toHaveAccessibleName(/opens in a new tab/i)
  }
  await expect(page.locator('.music__featured-video'))
    .toHaveAccessibleName(/Fortin Nameless Suite.*opens in a new tab/i)
})
