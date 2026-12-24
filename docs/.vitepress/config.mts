import { defineConfig } from 'vitepress'
import { PRODUCT_NAME, DOCS_BASE, DOCS_HOSTNAME } from './site'
import { sidebar } from './sidebar.mjs'
import { lazySidebar } from './lazy-sidebar'
import { renderForSearch } from './search-render'

export default defineConfig({
  title: PRODUCT_NAME,
  description: `Documentation of the ${PRODUCT_NAME} for the Godot engine`,
  base: DOCS_BASE,
  cleanUrls: true,
  lastUpdated: false,
  // The page map and the menu data go into one file the browser keeps, not into every page
  metaChunk: true,
  vite: { plugins: [lazySidebar()] },
  sitemap: { hostname: DOCS_HOSTNAME },
  appearance: false,
  themeConfig: {
    siteTitle: `${PRODUCT_NAME} documentation`,
    search: {
      provider: 'local',
      options: {
        _render: renderForSearch,
        // a guide a little before the many short entries of the class pages that have the same words
        miniSearch: { searchOptions: { boostDocument: (id: string) => (/^\/(general|basic)\//.test(id) ? 1.3 : 1) } },
      },
    },
    outline: { level: [2, 3], label: 'On this page' },
    docFooter: { prev: 'Previous', next: 'Next' },
    nav: [
      { text: 'General', link: '/general/', activeMatch: '^/general/' },
      { text: 'Basic', link: '/basic/', activeMatch: '^/basic/' },
      { text: 'Advanced', link: '/advanced/', activeMatch: '^/advanced/' },
      { text: 'Planned', link: '/planned/', activeMatch: '^/planned/' },
    ],
    // One menu on every page, with the sections in it. The tree inside a section goes system > pages.
    // The pages themselves are listed in sidebar.mjs
    sidebar,
  },
})
