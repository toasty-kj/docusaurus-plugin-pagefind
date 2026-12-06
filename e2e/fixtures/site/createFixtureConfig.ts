import type { Config } from '@docusaurus/types'
import { getVariant } from '../variants'

/**
 * The fixture site config, shared by every fixture site package (one per
 * Docusaurus version under test). `sharedSiteDir` is the path from the
 * calling site's dir to `site/`, which owns the docs and sidebars, so every
 * Docusaurus version builds the same content.
 */
export function createFixtureConfig(sharedSiteDir: string): Config {
	const variant = getVariant(process.env.FIXTURE_VARIANT)

	return {
		title: 'pagefind e2e fixture',
		url: 'https://example.com',
		baseUrl: variant.baseUrl,
		onBrokenLinks: 'throw',
		i18n: { defaultLocale: 'en', locales: ['en'] },
		presets: [
			[
				'classic',
				{
					docs: {
						path: `${sharedSiteDir}/docs`,
						sidebarPath: `${sharedSiteDir}/sidebars.ts`,
						routeBasePath: '/'
					},
					blog: false,
					theme: {}
				}
			]
		],
		plugins: [['docusaurus-plugin-pagefind', variant.pluginOptions]],
		themeConfig: {
			announcementBar: {
				id: 'chrome-probe',
				content: 'Announcement containing zzchrometoken',
				isCloseable: false
			},
			navbar: {
				title: 'Fixture zznavtoken',
				items: []
			},
			footer: {
				style: 'dark',
				copyright: 'Footer containing zzfootertoken'
			}
		}
	}
}
