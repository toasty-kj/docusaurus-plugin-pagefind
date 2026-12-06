import type { PluginOptions } from 'docusaurus-plugin-pagefind'

/**
 * Which builds a spec's assertions hold under. A spec lives in the
 * `e2e/tests/<tier>/` directory matching the tier it is true in, and each
 * variant runs only the tiers it satisfies — so specs never branch on the
 * variant they are running against.
 */
export type Tier = 'shared' | 'no-options' | 'options'

export interface Variant {
	name: string
	baseUrl: string
	/** Port the variant's docusaurus serve listens on for `site`; see variantPort. */
	port: number
	pluginOptions: PluginOptions
	tiers: Tier[]
}

export const variants: Variant[] = [
	{
		name: 'root-baseurl',
		baseUrl: '/',
		port: 3100,
		pluginOptions: {},
		tiers: ['shared', 'no-options']
	},
	{
		name: 'non-root-baseurl',
		baseUrl: '/fixture-base/',
		port: 3101,
		pluginOptions: {},
		tiers: ['shared', 'no-options']
	},
	{
		name: 'options-combined',
		baseUrl: '/',
		port: 3102,
		pluginOptions: {
			excludeGlobs: ['internal/**'],
			excludeSelectors: ['.ad-region'],
			rootSelector: 'main',
			forceLanguage: 'en',
			breadcrumbs: false
		},
		tiers: ['shared', 'options']
	}
]

/**
 * Port a variant is served on for the selected fixture site. Each site gets
 * its own range (site: 3100+, site-canary: 3200+), because outside CI
 * Playwright reuses any server already listening on a variant's URL, so a
 * shared port would run one site's specs against the other site's build.
 */
export function variantPort(variant: Variant): number {
	return variant.port + fixtureSites.indexOf(getFixtureSite()) * 100
}

/** Origin + baseUrl a variant is reachable at during e2e runs. */
export function variantUrl(variant: Variant): string {
	return `http://localhost:${variantPort(variant)}${variant.baseUrl}`
}

export function getVariant(name: string | undefined): Variant {
	const variant = variants.find((v) => v.name === name)
	if (!variant) {
		throw new Error(
			`Unknown FIXTURE_VARIANT: ${name ?? '(unset)'}. ` +
				`Known: ${variants.map((v) => v.name).join(', ')}`
		)
	}
	return variant
}

/**
 * Fixture site packages under `e2e/fixtures/`, one per Docusaurus version
 * under test. `site-canary` re-exports `site`'s config, so they differ only
 * in the Docusaurus version their package.json pins.
 */
export const fixtureSites = ['site', 'site-canary'] as const
export type FixtureSite = (typeof fixtureSites)[number]

/** The fixture site selected by FIXTURE_SITE, defaulting to `site`. */
export function getFixtureSite(
	name: string | undefined = process.env.FIXTURE_SITE
): FixtureSite {
	const site = name ?? 'site'
	if (!(fixtureSites as readonly string[]).includes(site)) {
		throw new Error(
			`Unknown FIXTURE_SITE: ${site}. Known: ${fixtureSites.join(', ')}`
		)
	}
	return site as FixtureSite
}
