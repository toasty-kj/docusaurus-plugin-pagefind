# docusaurus-plugin-pagefind

## 0.5.0

### Minor Changes

- f1a9972: Highlight the query term in search results with the site's primary color (`--ifm-color-primary`) instead of a fixed teal, so it matches the rest of the site in light and dark mode. This is a visible change: a site that never sets a primary color now sees Infima's default blue (`#3578e5`), and a site created from the classic template sees its green.

### Patch Changes

- 14c50c7: Keep the highlighted query term visible in the selected hit under CSS cascade layers (on by default in Docusaurus v4). `@docsearch/css` forces that color with a layered `!important`, which beat the plugin's unlayered `!important` and rendered the term white on a near-white row.

## 0.4.0

### Minor Changes

- 2d93cc8: Build the `pagefind.js` URL at runtime from `baseUrl` (`useBaseUrl`) and load it with `import(/* webpackIgnore: true */ url)`, instead of baking it into the bundle through webpack externals. On Docusaurus v4, Rspack caches the externals resolution without `baseUrl` in its cache key, so rebuilding with a different `baseUrl` from an unchanged config file (for example `baseUrl` read from an environment variable) shipped a stale URL and broke search.

  **Breaking for swizzled (ejected) `SearchBar` components:** re-eject or update both files. `createPagefindSearch` now takes the `pagefind.js` URL — pass `useBaseUrl('/pagefind/pagefind.js')` — and the ejected `PagefindClient` must accept that URL and load it with `import(/* webpackIgnore: true */ url)`, since the externals rewrite of the literal `/pagefind/pagefind.js` import is gone. Re-swizzling `SearchBar` gets both, but overwrites your ejected files: save your customizations first and reapply them afterward.

### Patch Changes

- 3410981: Keep the search modal on the site's Infima colors in dark mode. `@docsearch/css` declares `--docsearch-text-color` on `html[data-theme=dark]`, which outranked the plugin's `:root` override, so dark-mode text used DocSearch's `#f5f6f7` instead of `--ifm-font-color-base`. The `--docsearch-primary-color` and `--docsearch-text-color` overrides are now `!important`, which also keeps them winning when Docusaurus v4 polyfills CSS cascade layers into id-level specificity.
- 91cbe09: Import `DocSearchModal` statically from `@docsearch/react` instead of lazy-loading `@docsearch/react/modal`. That subpath only re-exports the main entry, which the search bar already imports, so the "lazy" chunk was a 145-byte shim and opening the modal waited on an extra request for nothing. The modal now opens synchronously, and the client bundle is slightly smaller.

## 0.3.0

### Minor Changes

- 300a817: Show the Docusaurus breadcrumbs of a page with its search results (e.g. `Guides › Deployment`), and `Guides › Deployment › Docker` for the sections of a page, so that results with the same title in different sections can be told apart. The breadcrumbs are read from each page at build time and indexed as Pagefind `breadcrumb` metadata; a page can set its own with `data-pagefind-meta="breadcrumb:…"`. Disable with the new `breadcrumbs: false` option.

### Patch Changes

- 21a9346: Update dependencies to pull in security fixes for transitive packages (brace-expansion, js-yaml, nanoid, postcss) and raise the declared floors to the versions actually installed: `@docsearch/css`/`@docsearch/react` ^3.9.0 and `fast-glob` ^3.3.3. The advisories affect build-time tooling only; the published runtime is unchanged.

## 0.2.2

### Patch Changes

- d52bb1c: Remove the `@iconify/react` runtime dependency from the search bar theme. The two hit-type icons (hashtag / document) are now inline SVGs, avoiding a runtime fetch to the Iconify API for what were two fixed icons.

## 0.2.1

### Patch Changes

- 1b42030: No functional package changes. Bumping to exercise the release pipeline
  fix (running `changeset tag` after publish so `changesets/action` can
  detect a successful publish) and unblock the wiki demo deploy, which has
  been silently skipped since the last two releases.

## 0.2.0

### Minor Changes

- 4eed668: fix `excludeGlobs` silently doing nothing when combined with `rootSelector`

  Previously, excluded pages were indexed anyway and merely marked with
  `data-pagefind-ignore="all"` on `<body>`. `rootSelector` (e.g. `main`) makes
  Pagefind scan only that subtree, so the marker on the ancestor `<body>` was
  never seen and the excluded page stayed searchable.

  `excludeGlobs` now filters files out before they are ever handed to Pagefind
  (via `addHTMLFile` instead of `addDirectory`), so exclusion holds regardless
  of any other indexing option.

  BREAKING: built HTML output no longer has `data-pagefind-ignore="all"`
  injected into excluded pages' `<body>` tags. Nothing should depend on that
  implementation detail, but flagging it since it changes build output.

- 5cecaf8: fix search returning no results under a non-root baseUrl

  BREAKING: remove the `outputPath` option. The Pagefind index is now always
  written to `<outDir>/pagefind`, which is what makes the runtime index reliably
  fetchable at `<baseUrl>/pagefind/pagefind.js`.

### Patch Changes

- 91d71a7: Run the pagefind indexing step in a plain Node child process
  (`pagefindWorker.mjs`) and remove the `new Function` dynamic-import hack.
  Docusaurus loads plugins through jiti, whose CJS sandbox cannot natively
  `import()` the ESM-only `pagefind` package; a spawned Node process can. No
  public API changes.

## 0.1.1

### Patch Changes

- 789d0db: navbar search button and fix modal empty-state spacing
