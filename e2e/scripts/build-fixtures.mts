import { execSync } from 'node:child_process'
import path from 'node:path'
import { getFixtureSite, variants } from '../fixtures/variants.ts'

// Builds every fixture variant sequentially, before `playwright test` runs
// (wired up via the root `test:e2e` script). This cannot live in Playwright's
// globalSetup or in the webServer commands: webServers start before
// globalSetup and in parallel, and concurrent `docusaurus build` runs of the
// same site dir race on the shared .docusaurus/ dir and webpack cache. The
// webServer entries in playwright.config.ts only serve the output built here.
//
// FIXTURE_SITE picks the fixture site package (one per Docusaurus version).
//
// Output goes to the fixture site's own build/ dir, whose nearest
// package.json declares no "type": Docusaurus v4 require()s the CommonJS SSR
// chunks it writes to <outDir>/__server, and anywhere else under e2e/ Node
// would load them as ESM (e2e/package.json is "type": "module"), so every
// page would render the error fallback.
const repoRoot = path.resolve(import.meta.dirname, '../..')
const site = getFixtureSite()

for (const variant of variants) {
	console.log(`[build-fixtures] building ${site} variant: ${variant.name}`)
	execSync(
		`pnpm --filter @fixtures/${site} exec docusaurus build --out-dir build/${variant.name}`,
		{
			stdio: 'inherit',
			cwd: repoRoot,
			env: { ...process.env, FIXTURE_VARIANT: variant.name }
		}
	)
}
