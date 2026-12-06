---
"docusaurus-plugin-pagefind": patch
---

Import `DocSearchModal` statically from `@docsearch/react` instead of lazy-loading `@docsearch/react/modal`. That subpath only re-exports the main entry, which the search bar already imports, so the "lazy" chunk was a 145-byte shim and opening the modal waited on an extra request for nothing. The modal now opens synchronously, and the client bundle is slightly smaller.
