---
id: installation
title: Installation
sidebar_position: 2
---

# Installation

## Requirements

- Docusaurus >= 3.0
- Node.js >= 20
- `pagefind` >= 1.0 (installed separately — you control the version)

## Install

```bash
pnpm add docusaurus-plugin-pagefind
pnpm add -D pagefind
```

## Register the plugin

```ts title="docusaurus.config.ts"
const config = {
  plugins: [
    ['docusaurus-plugin-pagefind', {}],
  ],
}
```

Build your site to generate the search index:

```bash
pnpm docusaurus build
```

## Try search locally

:::warning Search does not work in the dev server

The index is generated after the build (`postBuild`), so `docusaurus start`
has no index to load: the search modal opens, but every query returns no
results. This is expected.

:::

Build the site, then serve the build output:

```bash
pnpm docusaurus build
pnpm docusaurus serve
```

`docusaurus serve` serves the `build/` directory, including the generated
`build/pagefind/` index, at `http://localhost:3000`. Any static file server
pointed at `build/` works too.

Rebuild whenever content changes — the index reflects the last build only.
