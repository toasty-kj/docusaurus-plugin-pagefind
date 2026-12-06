// @docsearch/react ships no declaration for its "modal" subpath entry, which
// re-exports DocSearchModal from the typed main entry.
declare module '@docsearch/react/modal' {
	export { DocSearchModal } from '@docsearch/react'
}
