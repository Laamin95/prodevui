// Tiny dependency-free highlighter for the docs (Vue templates, TS/JS, shell).
// Returns HTML with <span class="tk-*"> tokens; colours live in docs.css.

const escapeHtml = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')

const wrap = (cls: string, s: string) => `<span class="tk-${cls}">${escapeHtml(s)}</span>`

const TS_KEYWORDS =
  /^(import|from|export|default|const|let|var|function|return|if|else|await|async|new|type|interface|true|false|null|undefined|as)$/

function highlightScript(code: string): string {
  const re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|(`(?:\\.|[^`])*`|'(?:\\.|[^'\n])*'|"(?:\\.|[^"\n])*")|(\b\d+(?:\.\d+)?\b)|([A-Za-z_$][\w$]*)(?=\s*\()|([A-Za-z_$][\w$]*)/g
  let out = ''
  let last = 0
  for (const m of code.matchAll(re)) {
    out += escapeHtml(code.slice(last, m.index))
    const [tok, comment, str, num, fn, word] = m
    if (comment) out += wrap('comment', tok)
    else if (str) out += wrap('string', tok)
    else if (num) out += wrap('number', tok)
    else if (fn) out += TS_KEYWORDS.test(fn) ? wrap('keyword', fn) : wrap('fn', fn)
    else if (word) out += TS_KEYWORDS.test(word) ? wrap('keyword', word) : escapeHtml(word)
    last = m.index! + tok.length
  }
  return out + escapeHtml(code.slice(last))
}

function highlightTag(tag: string): string {
  // tag = "<Name attr="x" :bind="y" />" (quotes respected by the caller's regex)
  const m = tag.match(/^(<\/?)([\w:.-]+)([\s\S]*?)(\/?>)$/)
  if (!m) return escapeHtml(tag)
  const [, open, name, attrs, close] = m
  const attrRe = /([^\s=]+)(?:(=)("[^"]*"|'[^']*'))?/g
  let body = ''
  let last = 0
  for (const a of attrs.matchAll(attrRe)) {
    body += escapeHtml(attrs.slice(last, a.index))
    const [full, key, eq, val] = a
    const isDirective = /^(v-|:|@|#)/.test(key)
    body += wrap(isDirective ? 'directive' : 'attr', key)
    if (eq) body += escapeHtml(eq) + wrap('string', val)
    last = a.index! + full.length
  }
  body += escapeHtml(attrs.slice(last))
  const isComponent = /^[A-Z]/.test(name)
  return wrap('punct', open) + wrap(isComponent ? 'component' : 'tag', name) + body + wrap('punct', close)
}

function highlightTemplate(code: string): string {
  const re = /(<!--[\s\S]*?-->)|(<\/?[A-Za-z][\w:.-]*(?:\s+(?:[^\s"'>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'))?))*\s*\/?>)|(\{\{[\s\S]*?\}\})/g
  let out = ''
  let last = 0
  for (const m of code.matchAll(re)) {
    out += escapeHtml(code.slice(last, m.index))
    const [tok, comment, tag, mustache] = m
    if (comment) out += wrap('comment', tok)
    else if (tag) out += highlightTag(tag)
    else if (mustache) out += wrap('punct', '{{') + highlightScript(mustache.slice(2, -2)) + wrap('punct', '}}')
    last = m.index! + tok.length
  }
  return out + escapeHtml(code.slice(last))
}

function highlightShell(code: string): string {
  return code
    .split('\n')
    .map(line => {
      if (line.trim().startsWith('#')) return wrap('comment', line)
      const [cmd, ...rest] = line.split(' ')
      return wrap('fn', cmd) + (rest.length ? ' ' + escapeHtml(rest.join(' ')) : '')
    })
    .join('\n')
}

export type Lang = 'vue' | 'ts' | 'js' | 'bash' | 'css'

export function highlight(code: string, lang: Lang = 'vue'): string {
  if (lang === 'bash') return highlightShell(code)
  if (lang === 'ts' || lang === 'js' || lang === 'css') return highlightScript(code)
  // Vue SFC: highlight <script> bodies as script, everything else as template
  return code
    .split(/(<script[^>]*>[\s\S]*?<\/script>)/g)
    .map(part => {
      const s = part.match(/^(<script[^>]*>)([\s\S]*?)(<\/script>)$/)
      return s ? highlightTag(s[1]) + highlightScript(s[2]) + highlightTag(s[3]) : highlightTemplate(part)
    })
    .join('')
}
