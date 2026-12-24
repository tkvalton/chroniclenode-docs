// What the search knows of a page. Guides are searched in full. A class page (made from the code comments, some 1700 of them) is searched by
// its name and description and by the NAMES of its members: not the text of each member, the tables that repeat the names, the code examples,
// or a function that only takes its text from a base class (it is found there). This is what keeps the search index small.
const CLASS_PAGE = '<!-- generated from the code comments'
const MEMBER_PARTS = /^## (Signals|Enumerations|Constants|Property descriptions|Variable descriptions|Method descriptions)\s*$/

function classForSearch(source: string): string {
  const out: string[] = []
  let part = '' // the "## ..." part of the page the line is in
  let pending: string | null = null // the heading of a method, kept until its text shows that the method is its own
  let fenced = false
  const flush = () => {
    if (pending) out.push(pending)
    pending = null
  }
  for (const line of source.replace(/\r\n/g, '\n').split('\n')) {
    // (a fence is a line of its own: ``` with text after it on the same line does not open a block)
    if (/^```[\w-]*\s*$/.test(line)) { fenced = !fenced; continue }
    if (fenced) continue
    if (line.startsWith('## ')) {
      flush()
      part = line
      // the constants have no headings of their own: their part is what a search for one leads to
      if (!MEMBER_PARTS.test(line) || line.startsWith('## Constants')) out.push(line)
      continue
    }
    if (line.startsWith('# ')) { out.push(line, ''); continue }
    if (MEMBER_PARTS.test(part)) {
      if (line.startsWith('### ')) {
        flush()
        const anchor = line.match(/\{#[^}]*\}\s*$/)?.[0] ?? ''
        const head = line.slice(4, line.length - anchor.length)
        const called = head.match(/(\w+)\s*\(/) // "void name( ... )" or "name( ... )"
        const named = head.match(/^enum (.+?)\s*$/) ?? head.match(/(\w+)\s*(?:=.*)?$/) // "Type name = value"
        const text = called ? `${called[1]}()` : head.startsWith('enum ') ? `enum ${named?.[1]}` : named?.[1] ?? head
        // the name once more as the text of the entry: without any, a member ranks below a page that only mentions the words
        const heading = `### ${text} ${anchor}\n\n${text.replace('()', '')}\n`
        if (part.startsWith('## Method')) pending = heading
        else out.push(heading)
      } else if (line.trim()) {
        if (pending && /^\*Overrides this function of \[|\*\(from \[/.test(line)) pending = null
        flush()
        const member = line.match(/^- (?:`[^`]*` )?\*\*(\w+)\*\*/) // a member of an enum, a constant
        if (member) out.push(member[1], '')
      }
      continue
    }
    if (part.startsWith('## Properties') || part.startsWith('## Variables') || part.startsWith('## Methods')) continue
    if (line.startsWith('**Inherits:**') || line.startsWith('**Inherited by:**') || line.startsWith(CLASS_PAGE)) continue
    out.push(line)
  }
  flush()
  return out.join('\n')
}

export function renderForSearch(source: string, env: any, md: any): string {
  const html = md.render(source.startsWith(CLASS_PAGE) ? classForSearch(source) : source, env)
  return env.frontmatter?.search === false ? '' : html
}
