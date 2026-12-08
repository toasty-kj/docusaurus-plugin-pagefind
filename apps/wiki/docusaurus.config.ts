import type { Config } from '@docusaurus/types'

const config: Config = {
	title: 'docusaurus-plugin-pagefind',
	tagline: 'Fast offline search for Docusaurus powered by Pagefind',
	url: 'https://toasty-kj.github.io',
	baseUrl: '/docusaurus-plugin-pagefind/',
	onBrokenLinks: 'throw',
	markdown: { hooks: { onBrokenMarkdownLinks: 'warn' } },
	i18n: { defaultLocale: 'en', locales: ['en'] },

	presets: [
		[
			'classic',
			{
				docs: { sidebarPath: './sidebars.ts', routeBasePath: '/' },
				blog: false,
				theme: {}
			}
		]
	],

	plugins: [
		[
			'docusaurus-plugin-pagefind',
			{
				excludeSelectors: ['.navbar', 'footer']
			}
		]
	],

	themeConfig: {
		metadata: [
			{
				name: 'google-site-verification',
				content: 'Wr5UbBgO2lhal-EPOYuxn88gWdpceC7122NSgRmAsZU'
			},
			{
				name: 'description',
				content:
					'docusaurus-plugin-pagefind: fast, offline full-text search for Docusaurus sites powered by Pagefind, with a DocSearch-style search modal.'
			},
			{
				name: 'keywords',
				content:
					'docusaurus, pagefind, docusaurus plugin, search, offline search, static search, docsearch'
			}
		],
		navbar: {
			title: 'docusaurus-plugin-pagefind',
			items: [
				{ to: '/changelog', label: 'Changelog', position: 'right' },
				{
					href: 'https://github.com/toasty-kj/docusaurus-plugin-pagefind',
					label: 'GitHub',
					position: 'right'
				}
			]
		}
	}
}

export default config
