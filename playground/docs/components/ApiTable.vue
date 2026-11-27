<template>
  <div class="space-y-8">
    <div v-for="entry in entries" :key="entry.tag" class="space-y-4">
      <h3 v-if="entries.length > 1" class="doc-h3 font-mono">&lt;{{ entry.tag }}&gt;</h3>

      <div v-if="entry.props.length" class="doc-table-wrap">
        <table class="doc-table">
          <thead>
            <tr><th>Prop</th><th>Type</th><th>Default</th></tr>
          </thead>
          <tbody>
            <tr v-for="p in entry.props" :key="p.name">
              <td>
                <code class="doc-prop">{{ p.name }}</code>
                <span v-if="p.required" class="doc-required" title="Required">*</span>
              </td>
              <td><code class="doc-type">{{ p.type }}</code></td>
              <td><code v-if="p.default !== undefined" class="doc-default">{{ p.default }}</code><span v-else class="doc-muted">—</span></td>
            </tr>
          </tbody>
        </table>
      </div>
      <p v-else class="doc-muted text-sm">This component has no props.</p>

      <div v-if="entry.emits.length" class="space-y-2">
        <h4 class="doc-h4">Events</h4>
        <div class="flex flex-wrap gap-2">
          <code v-for="e in entry.emits" :key="e" class="doc-pill">@{{ e }}</code>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, type Component } from 'vue'

const props = defineProps<{ components: { tag: string; source: Component }[] }>()

type RawProp = { type?: unknown; required?: boolean; default?: unknown } | null | Function | Function[]

const typeName = (t: unknown): string => {
  if (!t) return 'any'
  if (Array.isArray(t)) return t.map(typeName).join(' | ')
  if (typeof t === 'function') {
    const n = (t as Function).name
    return ({ String: 'string', Number: 'number', Boolean: 'boolean', Array: 'array', Object: 'object', Function: 'function', Date: 'Date' } as Record<string, string>)[n] ?? n
  }
  return 'any'
}

const formatDefault = (d: unknown, type: string): string | undefined => {
  if (d === undefined) return undefined
  if (typeof d === 'function' && !type.includes('function')) {
    try { d = (d as () => unknown)() } catch { return '() => …' }
  }
  if (typeof d === 'function') return '() => …'
  if (typeof d === 'string') return `'${d}'`
  try {
    const s = JSON.stringify(d)
    return s.length > 40 ? s.slice(0, 37) + '…' : s
  } catch { return String(d) }
}

function describe(source: Component) {
  const raw = ((source as any).props ?? {}) as Record<string, RawProp> | string[]
  const list = Array.isArray(raw)
    ? raw.map(name => ({ name, type: 'any', required: false, default: undefined as string | undefined }))
    : Object.entries(raw).map(([name, def]) => {
        const opts = (typeof def === 'function' || Array.isArray(def) || def === null) ? { type: def } : def
        const type = typeName(opts.type)
        return { name, type, required: !!opts.required, default: formatDefault(opts.default, type) }
      })
  // Vue adds a Boolean default of false for boolean props without one
  list.forEach(p => { if (p.type === 'boolean' && p.default === undefined) p.default = 'false' })
  list.sort((a, b) => Number(b.name === 'modelValue') - Number(a.name === 'modelValue') || a.name.localeCompare(b.name))

  const em = (source as any).emits
  const emits: string[] = Array.isArray(em) ? em : em ? Object.keys(em) : []
  return { props: list.map(p => ({ ...p, name: p.name === 'modelValue' ? 'v-model' : kebab(p.name) })), emits }
}

const kebab = (s: string) => s.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()

const entries = computed(() => props.components.map(c => ({ tag: c.tag, ...describe(c.source) })))
</script>
