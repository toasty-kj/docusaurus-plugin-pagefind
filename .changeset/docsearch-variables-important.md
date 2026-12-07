---
"docusaurus-plugin-pagefind": patch
---

Keep the search modal on the site's Infima colors in dark mode. `@docsearch/css` declares `--docsearch-text-color` on `html[data-theme=dark]`, which outranked the plugin's `:root` override, so dark-mode text used DocSearch's `#f5f6f7` instead of `--ifm-font-color-base`. The `--docsearch-primary-color` and `--docsearch-text-color` overrides are now `!important`, which also keeps them winning when Docusaurus v4 polyfills CSS cascade layers into id-level specificity.
