import path from 'node:path'
import type { Config } from '@docusaurus/types'
import { getVariant } from '../variants'

const variant = getVariant(process.env.FIXTURE_VARIANT)

const config: Config = {
	title: 'pagefind e2e fixture',
	url: 'https://example.com',
	baseUrl: variant.baseUrl,
	onBrokenLinks: 'throw',
	i18n: { defaultLocale: 'en', locales: ['en'] },
	presets: [
		[
			'classic',
			{
				// Absolute, because Docusaurus resolves relative paths against the
				// site being built, and site-canary re-exports this config.
				docs: {
					path: path.join(__dirname, 'docs'),
					sidebarPath: path.join(__dirname, 'sidebars.ts'),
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

export default config
