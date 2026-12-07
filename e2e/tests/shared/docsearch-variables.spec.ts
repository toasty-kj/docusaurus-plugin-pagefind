import { expect, type Page, test } from '@playwright/test'
import { openSearch } from '../helpers'

// The modal takes its colors from the site's Infima theme through the
// --docsearch-* variables that styles.css sets. @docsearch/css declares the
// same variables, and wins wherever its selector is more specific: always for
// html[data-theme=dark], and for every rule on Docusaurus v4 sites without a
// browserslist, where CSS cascade layers are polyfilled into id-level
// specificity. Reading the computed values catches either case.
const THEMED_VARIABLES = [
	['--docsearch-primary-color', '--ifm-color-primary'],
	['--docsearch-text-color', '--ifm-font-color-base']
] as const

async function computedVariables(page: Page) {
	return page.locator('.DocSearch-Modal').evaluate((modal, pairs) => {
		const style = getComputedStyle(modal)
		return pairs.map(([docsearch, infima]) => ({
			docsearch,
			actual: style.getPropertyValue(docsearch).trim(),
			expected: style.getPropertyValue(infima).trim()
		}))
	}, THEMED_VARIABLES)
}

for (const theme of ['light', 'dark'] as const) {
	test(`the modal uses the site's Infima colors in ${theme} mode`, async ({
		page
	}) => {
		await openSearch(page)
		await page.evaluate((t) => {
			document.documentElement.dataset.theme = t
		}, theme)

		for (const { docsearch, actual, expected } of await computedVariables(
			page
		)) {
			expect(expected, `${docsearch} has an Infima value`).not.toBe('')
			expect(actual, docsearch).toBe(expected)
		}
	})
}
