// The menu holds every page of the site, some 1700 of them. VitePress writes all of it into the HTML of every page, closed groups too.
// Here the entries of a closed group are made only when it is first opened (by the reader, or because it holds the page shown).
// The menu looks and works the same; this changes the theme's VPSidebarItem as it is built, and stops the build if a new VitePress no longer
// has the lines it changes.
export function lazySidebar() {
  const changes: [string, string][] = [
    ["import { computed } from 'vue'", "import { computed, ref, watchPostEffect } from 'vue'"],
    [
      'const sectionTag = computed(',
      'const opened = ref(!props.item.collapsed)\nwatchPostEffect(() => {\n  if (!collapsed.value) opened.value = true\n})\n\nconst sectionTag = computed(',
    ],
    ['<div v-if="item.items && item.items.length" class="items">', '<div v-if="opened && item.items && item.items.length" class="items">'],
  ]
  return {
    name: 'lazy-sidebar',
    enforce: 'pre' as const,
    transform(code: string, id: string) {
      if (!id.replace(/\\/g, '/').endsWith('theme-default/components/VPSidebarItem.vue')) return
      for (const [from, to] of changes) {
        if (!code.includes(from)) throw new Error(`lazy-sidebar: VPSidebarItem.vue has no "${from}" any more`)
        code = code.replace(from, to)
      }
      return code
    },
  }
}
