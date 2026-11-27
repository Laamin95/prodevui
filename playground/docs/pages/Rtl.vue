<template>
  <article>
    <header class="mb-12 space-y-3">
      <p class="doc-eyebrow">Getting started</p>
      <h1 class="doc-h1">RTL and Dhivehi</h1>
      <p class="doc-lead">
        Every component works right to left. Fields switch to RTL and the Thaana font with
        <code class="doc-inline-code">lang="dv"</code>. Everything else follows the direction of the page or of the element around it.
      </p>
    </header>

    <div class="doc-examples">
      <DocSection title="Choosing the direction" description="Pick the narrowest scope that fits. The rules are checked in this order.">
        <div class="doc-table-wrap">
          <table class="doc-table">
            <thead><tr><th>Scope</th><th>How</th><th>Use it for</th></tr></thead>
            <tbody>
              <tr><td>One field</td><td><code class="doc-prop">lang="dv"</code> or <code class="doc-prop">dir="rtl"</code></td><td class="doc-muted">A Dhivehi name field on an English form</td></tr>
              <tr><td>A section</td><td><code class="doc-prop">&lt;div dir="rtl" lang="dv"&gt;</code></td><td class="doc-muted">A card or form that is entirely in Dhivehi</td></tr>
              <tr><td>The whole app</td><td><code class="doc-prop">setRtl(true)</code></td><td class="doc-muted">A Dhivehi-first app; sets dir and lang on &lt;html&gt;</td></tr>
            </tbody>
          </table>
        </div>
        <p class="doc-prose mt-4 doc-muted">
          Menus, calendars, dialogs and drawers open in a layer outside your layout. They take their direction,
          language and font from the place they were opened, so a Select inside an RTL card opens an RTL list.
        </p>
        <CodeBlock class="mt-4" lang="vue" :code="usage" />
      </DocSection>

      <DocSection title="Dhivehi font" description="Anything in Dhivehi gets the dhivehi class, and setRtl(true) adds rtl-font to the page. Both use the Rasmee font, which ships inside prodevui.css, so there is nothing to install.">
        <div class="doc-example__frame">
          <div class="doc-example__preview flex flex-wrap items-baseline gap-x-8 gap-y-3" dir="rtl" lang="dv">
            <span class="dhivehi text-3xl">ދިވެހިރާއްޖެ</span>
            <span class="dhivehi text-lg">ޗުއްޓީއަށް އެދުން ހުށަހަޅާ</span>
          </div>
        </div>
        <p class="doc-prose mt-6">
          To use a different font, set the variable in your app. It's defined in a CSS cascade layer, so your value always wins,
          wherever your stylesheet loads, and it also covers <code>setRtl(true)</code>:
        </p>
        <CodeBlock class="mt-4" lang="css" filename="src/style.css" :code="fontVarCss" />
        <p class="doc-prose mt-6">Or style the class directly, in CSS that loads after <code>prodevui/style.css</code>:</p>
        <CodeBlock class="mt-4" lang="css" filename="src/style.css" :code="fontClassCss" />
        <p class="doc-prose mt-6 doc-muted">
          Use the <code>dhivehi</code> class on your own elements too, for example
          <code>&lt;h1 class="dhivehi"&gt;</code>, and <code>v-tooltip.dhivehi</code> on tooltips.
        </p>
      </DocSection>

      <DocSection title="Every component in RTL" description="The same components, rendered inside dir=&quot;rtl&quot; lang=&quot;dv&quot;. Open the menus, the calendar, the dialog and the drawer to check the layers too.">
        <div dir="rtl" lang="dv" class="dhivehi grid gap-4 sm:grid-cols-2">
          <div v-for="cell in cells" :key="cell" class="rtl-cell" :class="{ 'sm:col-span-2': wide.includes(cell) }">
            <p class="rtl-cell__name" dir="ltr">{{ cell }}</p>

            <template v-if="cell === 'InputText'">
              <InputText id="rtl-name" v-model="f.name" label="ނަން" prepend-icon="user" clearable :counter="40" lang="dv" />
            </template>
            <template v-else-if="cell === 'InputNumber'">
              <InputNumber id="rtl-days" v-model="f.days" label="ދުވަސް" :min="0" :max="30" lang="dv" />
            </template>
            <template v-else-if="cell === 'Textarea'">
              <Textarea id="rtl-note" v-model="f.note" label="ނޯޓު" :rows="2" lang="dv" />
            </template>
            <template v-else-if="cell === 'Select'">
              <Select id="rtl-type" v-model="f.type" label="ބާވަތް" :items="types" item-title="title" item-value="value" lang="dv" />
            </template>
            <template v-else-if="cell === 'DatePicker'">
              <DatePicker id="rtl-date" v-model="f.date" label="ތާރީޚް" lang="dv" />
            </template>
            <template v-else-if="cell === 'SearchInput'">
              <SearchInput id="rtl-search" v-model="f.search" label="ހޯދާ" lang="dv" />
            </template>
            <template v-else-if="cell === 'Checkbox / Radio / Switch'">
              <div class="space-y-3">
                <Checkbox id="rtl-agree" v-model="f.agree" label="އެއްބަސްވަމެވެ" />
                <Radio id="rtl-plan" v-model="f.plan" :items="plans" item-label="name" item-value="id" inline />
                <Switch id="rtl-notify" v-model="f.notify" label="ނޯޓިފިކޭޝަން" />
              </div>
            </template>
            <template v-else-if="cell === 'Button / Chip / Badge'">
              <div class="flex flex-wrap items-center gap-2">
                <Button prepend-icon="plus">އިތުރުކުރޭ</Button>
                <Button variant="outlined" append-icon="arrow-left">ކުރިއަށް</Button>
                <Chip label="ފައިނޭންސް" closable />
                <Badge variant="success" dot>ހުޅުވިފައި</Badge>
              </div>
            </template>
            <template v-else-if="cell === 'Dropdown'">
              <Dropdown label="ޢަމަލުތައް" :items="[{ label: 'ބަދަލުކުރޭ' }, { label: 'ފޮހެލާ' }]" />
            </template>
            <template v-else-if="cell === 'Overlay / Drawer'">
              <div class="flex flex-wrap gap-2">
                <Button variant="outlined" @click="dialog = true">ޑައިލޮގް</Button>
                <Button variant="outlined" @click="drawer = true">ޑްރޯއަރ</Button>
              </div>
              <Overlay v-model="dialog" title="ޔަގީންތޯ؟" closebutton :persistent="false" width="w-[420px]">
                <p>މި ޢަމަލު އަނބުރާ ނުގެނެވޭނެ.</p>
                <template #footer>
                  <Button variant="text" @click="dialog = false">ނޫން</Button>
                  <Button color="danger" @click="dialog = false">އާދެ</Button>
                </template>
              </Overlay>
              <Drawer v-model="drawer" location="start" title="ފިލްޓަރުތައް" :size="320">
                <Checkbox id="rtl-d-active" v-model="f.agree" label="ހަރަކާތްތެރި" />
              </Drawer>
            </template>
            <template v-else-if="cell === 'Breadcrumbs'">
              <Breadcrumbs :items="crumbs" />
            </template>
            <template v-else-if="cell === 'Pagination'">
              <Pagination v-model="f.page" :total-pages="5" size="sm" />
            </template>
            <template v-else-if="cell === 'Toolbar'">
              <Toolbar title="ޕްރޮޖެކްޓްތައް">
                <Button size="sm" prepend-icon="plus">އާ</Button>
              </Toolbar>
            </template>
            <template v-else-if="cell === 'Tab'">
              <Tab v-model="f.tab" :tabs="[{ label: 'ތަފްސީލު' }, { label: 'މަސައްކަތް' }, { label: 'ފައިސާ' }]">
                <template #content-0><p class="text-sm">ތަފްސީލު</p></template>
                <template #content-1><p class="text-sm">މަސައްކަތް</p></template>
                <template #content-2><p class="text-sm">ފައިސާ</p></template>
              </Tab>
            </template>
            <template v-else-if="cell === 'Banner'">
              <Banner v-model="f.banner" title="ދަންނަވާލުން" message="ސިސްޓަމް މަރާމާތުކުރުމަށް ހުކުރު ދުވަހު ބަންދުވާނެ." />
            </template>
            <template v-else-if="cell === 'Expansion'">
              <Expansion v-model="f.panel" :items="panels" />
            </template>
            <template v-else-if="cell === 'Table'">
              <Table>
                <TableHead>
                  <TableRow><Th>ނަން</Th><Th>ބައި</Th><Th align="end" sortable sort-direction="asc">ގަޑި</Th></TableRow>
                </TableHead>
                <TableBody>
                  <TableRow><Td>ޢާއިޝާ</Td><Td muted>އިންޖިނިއަރިންގ</Td><Td align="end">38</Td></TableRow>
                  <TableRow><Td>ޙަސަން</Td><Td muted>ފައިނޭންސް</Td><Td align="end">41</Td></TableRow>
                </TableBody>
              </Table>
            </template>
            <template v-else-if="cell === 'Timeline'">
              <Timeline :items="timeline" side="one" condensed :elevation="0" />
            </template>
            <template v-else-if="cell === 'Progress / Skeleton / Avatar'">
              <div class="space-y-4">
                <Progress :model-value="40" label="ޕްރޮގްރެސް" show-value />
                <div class="flex items-center gap-3">
                  <Avatar name="Aisha Rasheed" />
                  <div class="flex-1"><Skeleton :lines="2" /></div>
                </div>
              </div>
            </template>
            <template v-else-if="cell === 'Divider'">
              <Divider text="ނުވަތަ" />
            </template>
          </div>
        </div>
      </DocSection>
    </div>
  </article>
</template>

<script setup lang="ts">
import { reactive, ref } from 'vue'
import CodeBlock from '../components/CodeBlock.vue'

const cells = [
  'InputText', 'InputNumber', 'Select', 'DatePicker', 'Textarea', 'SearchInput',
  'Checkbox / Radio / Switch', 'Button / Chip / Badge', 'Dropdown', 'Overlay / Drawer',
  'Breadcrumbs', 'Pagination', 'Toolbar', 'Tab', 'Banner', 'Expansion', 'Table', 'Timeline',
  'Progress / Skeleton / Avatar', 'Divider',
]
const wide = ['Toolbar', 'Banner', 'Table', 'Tab', 'Expansion']

const f = reactive({
  name: 'ޢާއިޝާ ރަޝީދު', days: 5, note: '', type: 'annual', date: null, search: '',
  agree: true, plan: 'b', notify: true, page: 2, tab: 0, banner: true, panel: [0] as number[],
})
const dialog = ref(false)
const drawer = ref(false)

const types = [
  { value: 'annual', title: 'އަހަރީ ޗުއްޓީ' },
  { value: 'sick', title: 'ބަލި ޗުއްޓީ' },
]
const plans = [{ id: 'a', name: 'ބޭސިކް' }, { id: 'b', name: 'ޕްރޯ' }]
const crumbs = [{ label: 'ފުރަތަމަ ޞަފްޙާ', href: '#' }, { label: 'ޕްރޮޖެކްޓްތައް', href: '#' }, { label: 'ހުޅުމާލެ' }]
const panels = [
  { title: 'ސުވާލު ފުރަތަމަ', content: 'ޖަވާބު ފުރަތަމަ' },
  { title: 'ސުވާލު ދެވަނަ', content: 'ޖަވާބު ދެވަނަ' },
]
const timeline = [
  { id: 1, title: 'ފުރަތަމަ މަރުޙަލާ', time: '2026-01-05', status: 'success' },
  { id: 2, title: 'ދެވަނަ މަރުޙަލާ', time: '2026-02-10', status: 'primary' },
]

const usage = `<!-- One field -->
<InputText v-model="name" label="ނަން" lang="dv" />

<!-- A whole section: everything inside, including menus, is RTL -->
<div dir="rtl" lang="dv" class="dhivehi">
  <Select v-model="type" label="ބާވަތް" :items="types" />
</div>

<!-- The whole app -->
<script setup>
import { setRtl } from 'prodevui'
setRtl(true)
<\/script>`

const fontVarCss = `@font-face {
  font-family: 'MV Faruma';
  src: url('./assets/fonts/Faruma.woff2') format('woff2');
  font-display: swap;
}

:root {
  --ui-dhivehi-font: 'MV Faruma', 'Noto Sans Thaana', sans-serif;
}`

const fontClassCss = `.dhivehi {
  font-family: 'MV Faruma', sans-serif;
}`
</script>

<style>
.rtl-cell {
  min-width: 0;
  padding: 1rem 1.125rem 1.25rem;
  border: 1px solid var(--doc-border);
  border-radius: 0.75rem;
  background: var(--doc-preview-bg);
}
.rtl-cell__name {
  margin-bottom: 0.75rem;
  font-family: var(--doc-mono);
  font-size: 0.6875rem;
  color: var(--doc-muted);
  text-align: left;
}
</style>
