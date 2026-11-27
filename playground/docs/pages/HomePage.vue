<template>
  <div class="docs home">
    <SiteHeader />

    <!-- ───────────── Hero ───────────── -->
    <section class="home-hero relative overflow-hidden">
      <div class="home-hero__grid" aria-hidden="true" />
      <div class="docs-shell relative grid items-center gap-12 pb-20 pt-14 lg:grid-cols-[minmax(0,1fr)_26rem] lg:gap-16 lg:pb-28 lg:pt-24">
        <div class="min-w-0">
          <RouterLink to="/docs/components/drawer" class="home-pill">
            <span class="home-pill__tag">New</span>
            Drawer, Progress and Skeleton in v{{ version }}
            <Icon name="arrow-right" type="micro" :size="16" />
          </RouterLink>

          <h1 class="home-title mt-6">
            Vue components for work apps, in English and
            <span class="home-title__dv dhivehi" lang="dv" dir="rtl">ދިވެހި</span>
          </h1>

          <p class="home-lead mt-6">
            ProdevUi gives Vue 3 apps {{ count }} components for forms, tables, feedback and navigation.
            They're styled with Tailwind, themed with CSS variables, and handle right-to-left Dhivehi without extra work.
          </p>

          <div class="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg" append-icon="arrow-right" @click="$router.push('/docs/installation')">Get started</Button>
            <Button size="lg" variant="outlined" @click="$router.push('/docs/components/button')">Browse components</Button>
          </div>

          <div class="home-install mt-8">
            <span class="doc-muted select-none">$</span>
            <code class="min-w-0 flex-1 truncate">{{ installCmd }}</code>
            <button type="button" class="home-install__copy" :aria-label="copied ? 'Copied' : 'Copy install command'" @click="copyInstall">
              <Icon :name="copied ? 'check' : 'clipboard-document'" type="outline" :size="18" />
            </button>
          </div>
        </div>

        <!-- Live, bilingual form: the thing only this library does -->
        <div class="home-card home-card--raised min-w-0" :class="{ dhivehi: lang === 'dv' }" :dir="lang === 'dv' ? 'rtl' : 'ltr'" :lang="lang">
          <div class="flex items-start justify-between gap-4">
            <div class="min-w-0">
              <p class="text-[0.9375rem] font-semibold">{{ t.title }}</p>
              <p class="mt-0.5 text-[0.8125rem] doc-muted">{{ t.who }}</p>
            </div>
            <div class="home-seg" role="group" aria-label="Language" dir="ltr">
              <button type="button" :class="{ 'is-on': lang === 'en' }" :aria-pressed="lang === 'en'" @click="lang = 'en'">EN</button>
              <button type="button" class="dhivehi" :class="{ 'is-on': lang === 'dv' }" :aria-pressed="lang === 'dv'" @click="lang = 'dv'">ދިވެހި</button>
            </div>
          </div>

          <div class="mt-5 space-y-4">
            <Select
              id="home-leave-type"
              :key="`type-${lang}`"
              v-model="leave.type"
              :label="t.type"
              :items="t.types"
              item-title="title"
              item-value="value"
              :lang="lang"
            />
            <div class="grid grid-cols-2 gap-3">
              <DatePicker id="home-leave-from" :key="`from-${lang}`" v-model="leave.from" :label="t.from" :lang="lang" />
              <DatePicker id="home-leave-to" :key="`to-${lang}`" v-model="leave.to" :label="t.to" :min-date="leave.from" :lang="lang" />
            </div>
            <Textarea id="home-leave-reason" :key="`reason-${lang}`" v-model="leave.reason" :label="t.reason" :rows="2" :lang="lang" />
          </div>

          <div class="mt-4">
            <Progress :model-value="18" :max="30" size="xs" color="success" />
            <p class="mt-1.5 text-xs doc-muted">{{ t.balance }}</p>
          </div>

          <div class="mt-5 flex items-center justify-end gap-2">
            <Button variant="text" size="sm">{{ t.cancel }}</Button>
            <Button size="sm" @click="notify(t.sent)">{{ t.submit }}</Button>
          </div>
        </div>
      </div>
    </section>

    <!-- ───────────── Showcase ───────────── -->
    <section class="home-band">
      <div class="docs-shell py-20 lg:py-28">
        <div class="max-w-2xl">
          <p class="home-eyebrow">Live examples</p>
          <h2 class="home-h2 mt-3">Real screens, built from the same components you install</h2>
          <p class="home-lead mt-4">Everything below works. Sort the invoices, switch settings on and off, and page through the list.</p>
        </div>

        <div class="mt-12 grid gap-5 lg:grid-cols-3">
          <!-- Invoices -->
          <div class="home-card min-w-0 lg:col-span-2">
            <div class="flex flex-wrap items-center justify-between gap-3">
              <div>
                <p class="home-card__title">Invoices</p>
                <p class="home-card__sub">Hulhumalé housing phase 3</p>
              </div>
              <div class="flex flex-wrap gap-1.5">
                <Chip
                  v-for="f in invoiceFilters"
                  :key="f"
                  :label="f"
                  size="small"
                  :variant="invoiceFilter === f ? 'tonal' : 'outlined'"
                  :color="invoiceFilter === f ? 'primary' : 'default'"
                  clickable
                  @click="invoiceFilter = f"
                />
              </div>
            </div>
            <div class="mt-4">
              <Table>
                <TableHead>
                  <TableRow>
                    <Th>Invoice</Th>
                    <Th class="hidden sm:table-cell">Client</Th>
                    <Th>Status</Th>
                    <Th align="right" sortable :sort-direction="amountSort" @sort="amountSort = amountSort === 'desc' ? 'asc' : 'desc'">Amount</Th>
                  </TableRow>
                </TableHead>
                <TableBody>
                  <TableRow v-for="inv in shownInvoices" :key="inv.id">
                    <Td mono>{{ inv.id }}</Td>
                    <Td class="hidden sm:table-cell">{{ inv.client }}</Td>
                    <Td><Badge :variant="statusVariant[inv.status]" size="sm">{{ inv.status }}</Badge></Td>
                    <Td align="right" class="tabular-nums">MVR {{ inv.amount.toLocaleString() }}</Td>
                  </TableRow>
                  <TableEmpty v-if="!shownInvoices.length" :colspan="4" message="No invoices with this status." />
                </TableBody>
              </Table>
            </div>
          </div>

          <!-- Budget -->
          <div class="home-card min-w-0">
            <p class="home-card__title">Project budget</p>
            <p class="home-card__sub">MVR 2.4M approved</p>
            <div class="mt-5 flex items-center gap-5">
              <ProgressCircular :model-value="64" :size="88" :width="8" show-value />
              <div class="text-sm">
                <p class="font-semibold tabular-nums">MVR 1,536,000</p>
                <p class="doc-muted">spent of 2,400,000</p>
              </div>
            </div>
            <div class="mt-6 space-y-4">
              <Progress v-for="b in budget" :key="b.label" :model-value="b.value" :color="b.color" size="xs" :label="b.label" show-value />
            </div>
          </div>

          <!-- Milestones -->
          <div class="home-card min-w-0">
            <p class="home-card__title">Payment milestones</p>
            <p class="home-card__sub">3 of 5 received</p>
            <div class="mt-4">
              <Timeline :items="milestones" side="one" segmented condensed :dot-size="22" :gap="16" :elevation="0">
                <template #dot="{ item }">
                  <span class="grid h-[22px] w-[22px] place-items-center rounded-full" :class="item.done ? 'bg-green-500 text-white' : item.active ? 'bg-primary text-white' : 'bg-color-3 doc-muted'">
                    <Icon :name="item.done ? 'check' : item.active ? 'clock' : 'minus'" type="micro" :size="12" />
                  </span>
                </template>
                <template #item="{ item }">
                  <div class="flex items-baseline justify-between gap-3">
                    <span class="text-sm font-medium">{{ item.title }}</span>
                    <span class="text-xs tabular-nums doc-muted">{{ item.amount }}</span>
                  </div>
                </template>
              </Timeline>
            </div>
          </div>

          <!-- Team -->
          <div class="home-card min-w-0">
            <div class="flex items-center justify-between">
              <div>
                <p class="home-card__title">Team</p>
                <p class="home-card__sub">4 people on this project</p>
              </div>
              <Button size="xs" variant="tonal" prepend-icon="user-plus">Invite</Button>
            </div>
            <ul class="mt-4 divide-y divide-color-3">
              <li v-for="m in team" :key="m.name" class="flex items-center gap-3 py-2.5">
                <Avatar :name="m.name" size="sm" />
                <div class="min-w-0 flex-1">
                  <p class="truncate text-sm font-medium">{{ m.name }}</p>
                  <p class="truncate text-xs doc-muted">{{ m.role }}</p>
                </div>
                <Badge :variant="m.away ? 'warning' : 'success'" size="sm" dot>{{ m.away ? 'On leave' : 'Available' }}</Badge>
              </li>
            </ul>
          </div>

          <!-- Settings -->
          <div class="home-card min-w-0">
            <p class="home-card__title">Notifications</p>
            <p class="home-card__sub">Choose what reaches your inbox</p>
            <div class="mt-5 space-y-4">
              <Switch id="home-n-tasks" v-model="prefs.tasks" label="Tasks assigned to me" />
              <Switch id="home-n-leave" v-model="prefs.leave" label="Leave requests to approve" />
              <Switch id="home-n-pay" v-model="prefs.payments" label="Payments received" />
              <Divider />
              <Radio
                id="home-n-digest"
                v-model="prefs.digest"
                :items="[{ id: 'now', name: 'Right away' }, { id: 'daily', name: 'Daily digest' }]"
                item-label="name"
                item-value="id"
                inline
              />
            </div>
            <div class="mt-5 flex justify-end">
              <Button size="sm" prepend-icon="check" @click="notify('Notification settings saved')">Save</Button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ───────────── Features ───────────── -->
    <section class="docs-shell py-20 lg:py-28">
      <div class="max-w-2xl">
        <p class="home-eyebrow">Why ProdevUi</p>
        <h2 class="home-h2 mt-3">Made for the internal tools Prodev builds every day</h2>
      </div>
      <div class="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
        <div v-for="f in features" :key="f.title" class="home-feature">
          <span class="home-feature__icon"><Icon :name="f.icon" type="outline" :size="20" /></span>
          <h3 class="mt-4 font-semibold">{{ f.title }}</h3>
          <p class="mt-2 text-sm leading-relaxed doc-muted">{{ f.text }}</p>
          <code v-if="f.code" class="mt-3 inline-block doc-inline-code">{{ f.code }}</code>
        </div>
      </div>
    </section>

    <!-- ───────────── Setup ───────────── -->
    <section class="home-band">
      <div class="docs-shell grid gap-10 py-20 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-16 lg:py-28">
        <div>
          <p class="home-eyebrow">Setup</p>
          <h2 class="home-h2 mt-3">From install to first screen in three steps</h2>
          <ol class="mt-8 space-y-2">
            <li v-for="(s, i) in steps" :key="s.title">
              <button type="button" class="home-step" :class="{ 'is-on': step === i }" @click="step = i">
                <span class="home-step__n">{{ i + 1 }}</span>
                <span class="min-w-0 text-left">
                  <span class="block font-medium">{{ s.title }}</span>
                  <span class="mt-0.5 block text-sm doc-muted">{{ s.text }}</span>
                </span>
              </button>
            </li>
          </ol>
          <RouterLink to="/docs/installation" class="doc-link mt-6 inline-flex items-center gap-1 text-sm font-medium">
            Full installation guide <Icon name="arrow-right" type="micro" :size="16" />
          </RouterLink>
        </div>
        <div class="min-w-0 self-center">
          <CodeBlock :code="steps[step].code" :lang="steps[step].lang" :filename="steps[step].file" />
        </div>
      </div>
    </section>

    <!-- ───────────── Directory ───────────── -->
    <section class="docs-shell py-20 lg:py-28">
      <div class="flex flex-wrap items-end justify-between gap-4">
        <div class="max-w-2xl">
          <p class="home-eyebrow">Components</p>
          <h2 class="home-h2 mt-3">{{ count }} components, each with live examples and an API table</h2>
        </div>
        <Button variant="outlined" append-icon="arrow-right" @click="$router.push('/docs/introduction')">Read the docs</Button>
      </div>
      <div class="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
        <div v-for="g in componentGroups" :key="g.title" class="min-w-0">
          <p class="text-sm font-semibold">{{ g.title }}</p>
          <ul class="mt-3 space-y-1.5">
            <li v-for="c in g.items" :key="c.slug">
              <RouterLink :to="`/docs/components/${c.slug}`" class="home-dir-link">{{ c.name }}</RouterLink>
            </li>
          </ul>
        </div>
      </div>
    </section>

    <!-- ───────────── Footer ───────────── -->
    <footer class="border-t" style="border-color: var(--doc-border)">
      <div class="docs-shell flex flex-wrap items-center justify-between gap-4 py-8 text-sm doc-muted">
        <p class="flex items-center gap-3"><BrandLogo class="text-base" /><span>v{{ version }} · MIT licence · Built for Prodev apps</span></p>
        <nav class="flex items-center gap-5">
          <RouterLink to="/docs/introduction" class="hover:text-[var(--text-color)]">Docs</RouterLink>
          <RouterLink to="/docs/theming" class="hover:text-[var(--text-color)]">Theming</RouterLink>
          <a href="https://github.com/Laamin95/prodevui" target="_blank" rel="noopener" class="hover:text-[var(--text-color)]">GitHub</a>
        </nav>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { computed, inject, reactive, ref } from 'vue'
import pkg from '../../../package.json'
import SiteHeader from '../components/SiteHeader.vue'
import BrandLogo from '../components/BrandLogo.vue'
import CodeBlock from '../components/CodeBlock.vue'
import { allComponents, componentGroups } from '../registry'

const version = pkg.version
const count = allComponents.length
const installCmd = `npm install github:Laamin95/prodevui#v${version}`

const copied = ref(false)
async function copyInstall() {
  try { await navigator.clipboard.writeText(installCmd) } catch { /* selection fallback not needed for a demo */ }
  copied.value = true
  setTimeout(() => (copied.value = false), 1600)
}

// Snackbars are mounted once in App.vue and provided as `useSnackbar`
const snackbar = inject<any>('useSnackbar', null)
const notify = (message: string) => snackbar?.success?.(message, { timeout: 2500 })

// ── Hero: bilingual leave request ──
const lang = ref<'en' | 'dv'>('en')
const copy = {
  en: {
    title: 'Leave request',
    who: 'Aisha Rasheed · Engineering',
    type: 'Leave type',
    types: [
      { value: 'annual', title: 'Annual leave' },
      { value: 'sick', title: 'Sick leave' },
      { value: 'family', title: 'Family responsibility leave' },
    ],
    from: 'From',
    to: 'To',
    reason: 'Reason',
    balance: '12 of 30 annual leave days left this year',
    cancel: 'Cancel',
    submit: 'Submit request',
    sent: 'Leave request sent to Hassan Zahir',
  },
  dv: {
    title: 'ޗުއްޓީއަށް އެދުން',
    who: 'ޢާއިޝާ ރަޝީދު · އިންޖިނިއަރިންގ',
    type: 'ޗުއްޓީގެ ބާވަތް',
    types: [
      { value: 'annual', title: 'އަހަރީ ޗުއްޓީ' },
      { value: 'sick', title: 'ބަލި ޗުއްޓީ' },
      { value: 'family', title: 'ޢާއިލީ ޒިންމާގެ ޗުއްޓީ' },
    ],
    from: 'ފަށާ ތާރީޚް',
    to: 'ނިމޭ ތާރީޚް',
    reason: 'ސަބަބު',
    balance: 'މި އަހަރަށް ބާކީ ހުރީ 30 ދުވަހުން 12 ދުވަސް',
    cancel: 'ކެންސަލް',
    submit: 'ހުށަހަޅާ',
    sent: 'ޗުއްޓީއަށް އެދުން ފޮނުވައިފި',
  },
}
const t = computed(() => copy[lang.value])
const leave = reactive({ type: 'annual', from: null as Date | null, to: null as Date | null, reason: '' })

// ── Showcase data ──
const invoices = [
  { id: 'INV-1042', client: 'Housing Development Corp.', status: 'Paid', amount: 184500 },
  { id: 'INV-1043', client: 'Malé City Council', status: 'Pending', amount: 42750 },
  { id: 'INV-1044', client: 'Addu Education Office', status: 'Overdue', amount: 96200 },
  { id: 'INV-1045', client: 'Kulhudhuffushi Hospital', status: 'Paid', amount: 15800 },
  { id: 'INV-1046', client: 'Fenaka Corporation', status: 'Pending', amount: 61300 },
]
const statusVariant: Record<string, string> = { Paid: 'success', Pending: 'warning', Overdue: 'error' }
const invoiceFilters = ['All', 'Paid', 'Pending', 'Overdue']
const invoiceFilter = ref('All')
const amountSort = ref<'asc' | 'desc'>('desc')
const shownInvoices = computed(() =>
  invoices
    .filter(i => invoiceFilter.value === 'All' || i.status === invoiceFilter.value)
    .sort((a, b) => (amountSort.value === 'desc' ? b.amount - a.amount : a.amount - b.amount)),
)

const budget = [
  { label: 'Materials', value: 78, color: 'primary' },
  { label: 'Labour', value: 61, color: 'success' },
  { label: 'Equipment hire', value: 92, color: 'warning' },
]

const milestones = [
  { id: 1, title: 'Signing advance', amount: 'MVR 480,000', done: true, lineClass: 'bg-green-500' },
  { id: 2, title: 'Foundation complete', amount: 'MVR 360,000', done: true, lineClass: 'bg-green-500' },
  { id: 3, title: 'Structure complete', amount: 'MVR 600,000', done: true, lineClass: 'bg-primary' },
  { id: 4, title: 'Roofing and finishes', amount: 'MVR 600,000', active: true },
  { id: 5, title: 'Handover', amount: 'MVR 360,000' },
]

const team = [
  { name: 'Aisha Rasheed', role: 'Senior engineer' },
  { name: 'Hassan Zahir', role: 'Project manager' },
  { name: 'Mariyam Shifa', role: 'Designer', away: true },
  { name: 'Ibrahim Naseem', role: 'Quantity surveyor' },
]

const prefs = reactive({ tasks: true, leave: true, payments: false, digest: 'daily' })

// ── Features ──
const features = [
  { icon: 'language', title: 'Right-to-left, built in', text: 'Set lang="dv" on a field and it switches to right-to-left with Thaana-friendly type. Timeline, Tab and the app bar follow the page direction.', code: 'lang="dv"' },
  { icon: 'moon', title: 'Dark mode from one class', text: 'Components read their colours from CSS variables. ThemeToggle adds the dark class to the page and remembers the choice.' },
  { icon: 'shield-check', title: 'Validation on every field', text: 'Pass rules to any field. Form checks every field on submit and tells you whether it all passed.', code: ':rules="[required]"' },
  { icon: 'adjustments-horizontal', title: 'Defaults you set once', text: 'defineUiConfig sets corner radius, size, colour and variant for the whole app, or for one component.', code: 'defineUiConfig()' },
  { icon: 'bell-alert', title: 'Feedback from anywhere', text: 'useSnackbar() shows a message and useConfirm() waits for a yes or no, from any component or store.', code: 'await confirm()' },
  { icon: 'swatch', title: 'Tailwind all the way down', text: 'Components are built with Tailwind utilities, so the classes you pass in work the way you expect.' },
]

// ── Setup steps ──
const steps = [
  {
    title: 'Install',
    text: 'Add the package and its peer dependencies.',
    lang: 'bash' as const,
    file: 'Terminal',
    code: `${installCmd}\nnpm install @heroicons/vue @vueuse/core @vueuse/components`,
  },
  {
    title: 'Register the plugin',
    text: 'Every component becomes available in every template.',
    lang: 'ts' as const,
    file: 'src/main.ts',
    code: `import { createApp } from 'vue'
import ProDevUI, { defineUiConfig } from 'prodevui'
import 'prodevui/style.css'
import App from './App.vue'

createApp(App)
  .use(ProDevUI, defineUiConfig({ defaults: { rounded: 'lg' } }))
  .mount('#app')`,
  },
  {
    title: 'Build a screen',
    text: 'Use the components by name. No imports needed.',
    lang: 'vue' as const,
    file: 'LeaveRequest.vue',
    code: `<template>
  <Form @submit="submit">
    <Select v-model="type" label="Leave type" :items="types" :rules="[required]" />
    <DatePicker v-model="from" label="From" />
    <Textarea v-model="reason" label="Reason" />
    <Button type="submit">Submit request</Button>
  </Form>
</template>`,
  },
]
const step = ref(0)
</script>

<style>
/* Homepage. Same tokens as the docs (docs.css); larger type and wider bands. */
.home-hero__grid {
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(var(--doc-border) 1px, transparent 1px),
    linear-gradient(90deg, var(--doc-border) 1px, transparent 1px);
  background-size: 48px 48px;
  mask-image: radial-gradient(ellipse 70% 60% at 70% 30%, #000 20%, transparent 75%);
  -webkit-mask-image: radial-gradient(ellipse 70% 60% at 70% 30%, #000 20%, transparent 75%);
  opacity: 0.6;
}
.home-pill {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.75rem 0.25rem 0.25rem;
  border: 1px solid var(--doc-border);
  border-radius: 999px;
  font-size: 0.8125rem;
  color: var(--doc-muted);
  background: var(--bg-color);
  transition: border-color .15s, color .15s;
}
.home-pill:hover { color: var(--text-color); border-color: color-mix(in srgb, var(--doc-accent) 40%, var(--doc-border)); }
.home-pill__tag {
  padding: 0.125rem 0.5rem;
  border-radius: 999px;
  font-size: 0.6875rem;
  font-weight: 600;
  color: var(--doc-accent);
  background: var(--doc-accent-soft);
}
.home-title {
  font-size: clamp(2.25rem, 5.2vw, 3.75rem);
  line-height: 1.05;
  font-weight: 700;
  letter-spacing: -0.035em;
  text-wrap: balance;
  max-width: 15ch;
}
.home-title__dv {
  display: inline-block;
  color: var(--doc-accent);
  letter-spacing: 0;
  font-weight: 600;
  line-height: 1.25;
}
.home-lead {
  font-size: 1.0625rem;
  line-height: 1.65;
  color: var(--doc-muted);
  max-width: 36rem;
}
.home-eyebrow {
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--doc-accent);
}
.home-h2 {
  font-size: clamp(1.625rem, 3vw, 2.25rem);
  line-height: 1.15;
  font-weight: 700;
  letter-spacing: -0.025em;
  text-wrap: balance;
}
.home-install {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  max-width: 34rem;
  padding: 0.5rem 0.5rem 0.5rem 1rem;
  border: 1px solid var(--doc-border);
  border-radius: 0.75rem;
  background: var(--doc-code-bg);
  font-family: var(--doc-mono);
  font-size: 0.8125rem;
  color: var(--doc-code-fg);
}
.home-install__copy {
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border-radius: 0.5rem;
  color: var(--doc-muted);
  transition: color .15s, background-color .15s;
}
.home-install__copy:hover { color: var(--text-color); background: var(--doc-surface); }

.home-card {
  padding: 1.5rem;
  border: 1px solid var(--doc-border);
  border-radius: 1rem;
  background: var(--bg-color);
}
.home-card--raised {
  box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04), 0 24px 48px -24px rgba(15, 23, 42, 0.18);
}
:root.dark .home-card--raised { box-shadow: 0 24px 48px -24px rgba(0, 0, 0, 0.6); }
.home-card__title { font-size: 0.9375rem; font-weight: 600; }
.home-card__sub { margin-top: 0.125rem; font-size: 0.8125rem; color: var(--doc-muted); }

.home-seg {
  display: inline-flex;
  flex-shrink: 0;
  padding: 0.1875rem;
  border-radius: 0.5rem;
  background: var(--doc-surface);
  border: 1px solid var(--doc-border);
}
.home-seg button {
  padding: 0.25rem 0.625rem;
  border-radius: 0.375rem;
  font-size: 0.75rem;
  font-weight: 500;
  color: var(--doc-muted);
  transition: color .15s, background-color .15s;
}
.home-seg button.is-on { color: var(--text-color); background: var(--bg-color); box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08); }

.home-band {
  background: var(--doc-surface);
  border-block: 1px solid var(--doc-border);
}

.home-feature__icon {
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: 0.625rem;
  color: var(--doc-accent);
  background: var(--doc-accent-soft);
}

.home-step {
  display: flex;
  gap: 1rem;
  width: 100%;
  padding: 0.875rem 1rem;
  border: 1px solid transparent;
  border-radius: 0.75rem;
  transition: background-color .15s, border-color .15s;
}
.home-step:hover { background: var(--bg-color); }
.home-step.is-on { background: var(--bg-color); border-color: var(--doc-border); }
.home-step__n {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 1.75rem;
  height: 1.75rem;
  border-radius: 999px;
  font-size: 0.8125rem;
  font-weight: 600;
  color: var(--doc-muted);
  border: 1px solid var(--doc-border);
}
.home-step.is-on .home-step__n { color: #fff; background: var(--doc-accent); border-color: var(--doc-accent); }

.home-dir-link { font-size: 0.875rem; color: var(--doc-muted); transition: color .15s; }
.home-dir-link:hover { color: var(--doc-accent); }

.home :where(.home-pill, .home-seg button, .home-step, .home-install__copy, .home-dir-link):focus-visible {
  outline: 2px solid var(--doc-accent);
  outline-offset: 2px;
}

</style>
