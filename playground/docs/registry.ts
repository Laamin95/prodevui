import type { Component } from 'vue'
import * as UI from '../../src/index'

export interface ComponentDoc {
  slug: string
  name: string
  /** Tag used in templates, e.g. "Button" */
  tag: string
  description: string
  /** The library component, read at runtime for the auto-generated API table */
  source?: Component
  /** Extra components documented on the same page (e.g. DropdownItem) */
  related?: { tag: string; source: Component }[]
  /** The page's examples (a playground/examples/*.vue file) */
  examples: () => Promise<{ default: Component }>
  /** The examples file already documents its API by hand */
  manualApi?: boolean
  /** A composable that is the main way to use the component */
  composable?: string
}

export interface DocGroup {
  title: string
  items: ComponentDoc[]
}

const ex = import.meta.glob('../examples/*Example.vue')
const load = (name: string) => ex[`../examples/${name}Example.vue`] as ComponentDoc['examples']

export const componentGroups: DocGroup[] = [
  {
    title: 'Form inputs',
    items: [
      { slug: 'input-text', name: 'Input Text', tag: 'InputText', source: UI.InputText, examples: load('InputText'), manualApi: true,
        description: 'A single-line text field with labels, icons, prefixes, a character counter, clearing and validation.' },
      { slug: 'input-number', name: 'Input Number', tag: 'InputNumber', source: UI.InputNumber, examples: load('InputNumber'), manualApi: true,
        description: 'A numeric field with step controls, min/max limits, decimal precision, thousand separators and mouse-wheel input.' },
      { slug: 'textarea', name: 'Textarea', tag: 'Textarea', source: UI.Textarea, examples: load('TextArea'),
        description: 'A multi-line text field that can auto-expand, count characters and be resized.' },
      { slug: 'select', name: 'Select', tag: 'Select', source: UI.Select, examples: load('Select'), manualApi: true,
        description: 'Pick one or many options from a list, with search, async loading and custom option templates.' },
      { slug: 'date-picker', name: 'Date Picker', tag: 'DatePicker', source: UI.Datepicker, examples: load('DatePicker'), manualApi: true,
        description: 'Choose a date, a range, several dates, a month or a time. Built on @vuepic/vue-datepicker.' },
      { slug: 'checkbox', name: 'Checkbox', tag: 'Checkbox', source: UI.Checkbox, examples: load('Checkbox'), manualApi: true,
        description: 'A checkbox for booleans or array selections, with an indeterminate state and custom true/false values.' },
      { slug: 'radio', name: 'Radio', tag: 'Radio', source: UI.Radio, examples: load('Radio'), manualApi: true,
        related: [{ tag: 'RadioGroup', source: UI.RadioGroup }, { tag: 'RadioItem', source: UI.RadioItem }],
        description: 'Choose exactly one option from a group, stacked or inline.' },
      { slug: 'switch', name: 'Switch', tag: 'Switch', source: UI.Switch, examples: load('Switch'), manualApi: true,
        description: 'An on/off toggle for settings that take effect immediately.' },
      { slug: 'file-upload', name: 'File Upload', tag: 'File', source: UI.File, examples: load('FileUpload'),
        description: 'Select files from the device, with drag and drop.' },
      { slug: 'search', name: 'Search Input', tag: 'SearchInput', source: UI.SearchInput, examples: load('Search'),
        description: 'A search field for filtering lists and tables.' },
      { slug: 'form', name: 'Form', tag: 'Form', source: UI.Form, examples: load('Form'),
        description: 'Wraps fields to validate them together and submit their values.' },
    ],
  },
  {
    title: 'Actions',
    items: [
      { slug: 'button', name: 'Button', tag: 'Button', source: UI.Button, examples: load('Button'), manualApi: true,
        description: 'Triggers an action. Comes in several variants, colours and sizes, with icons and a loading state.' },
      { slug: 'chip', name: 'Chip', tag: 'Chip', source: UI.Chip, examples: load('Chip'),
        related: [{ tag: 'ChipGroup', source: UI.ChipGroup }],
        description: 'Compact elements for tags, filters and selections.' },
      { slug: 'dropdown', name: 'Dropdown', tag: 'Dropdown', source: UI.Dropdown, examples: load('Dropdown'),
        related: [{ tag: 'DropdownItem', source: UI.DropdownItem }],
        description: 'A menu of actions that opens from a trigger.' },
    ],
  },
  {
    title: 'Feedback',
    items: [
      { slug: 'banner', name: 'Banner', tag: 'Banner', source: UI.Banner, examples: load('Banner'), manualApi: true,
        description: 'A prominent message at the top of a page or section, with optional actions.' },
      { slug: 'snackbar', name: 'Snackbar', tag: 'Snackbar', source: UI.Snackbar, examples: load('Snackbar'), manualApi: true, composable: 'useSnackbar',
        description: 'Brief messages about an app process, shown from anywhere with useSnackbar().' },
      { slug: 'confirm-dialog', name: 'Confirm Dialog', tag: 'ConfirmDialog', source: UI.ConfirmDialog, examples: load('ConfirmDialog'), manualApi: true, composable: 'useConfirm',
        description: 'A promise-based confirmation: await confirm() resolves true on confirm and false on cancel.' },
      { slug: 'overlay', name: 'Overlay', tag: 'Overlay', source: UI.Overlay, examples: load('Overlay'),
        description: 'A modal layer for dialogs, bottom sheets and fullscreen views.' },
      { slug: 'drawer', name: 'Drawer', tag: 'Drawer', source: UI.Drawer, examples: load('Drawer'),
        description: 'A panel that slides in from any edge for details, forms and filters, without leaving the page.' },
      { slug: 'progress', name: 'Progress', tag: 'Progress', source: UI.Progress, examples: load('Progress'),
        related: [{ tag: 'ProgressCircular', source: UI.ProgressCircular }, { tag: 'Spinner', source: UI.Spinner }],
        description: 'Shows how far along a task is, as a bar or a ring, or that something is loading.' },
      { slug: 'skeleton', name: 'Skeleton', tag: 'Skeleton', source: UI.Skeleton, examples: load('Skeleton'),
        description: 'Placeholder shapes that stand in for content while it loads.' },
      { slug: 'badge', name: 'Badge', tag: 'Badge', source: UI.Badge, examples: load('Badge'), manualApi: true,
        description: 'Small labels for status, counts and categories.' },
    ],
  },
  {
    title: 'Navigation',
    items: [
      { slug: 'breadcrumbs', name: 'Breadcrumbs', tag: 'Breadcrumbs', source: UI.Breadcrumbs, examples: load('Breadcrumbs'), manualApi: true,
        description: 'Shows where the current page sits in the site hierarchy.' },
      { slug: 'pagination', name: 'Pagination', tag: 'Pagination', source: UI.Pagination, examples: load('Pagination'), manualApi: true,
        description: 'Moves between pages of a long list or table.' },
      { slug: 'tab', name: 'Tab', tag: 'Tab', source: UI.Tab, examples: load('Tab'),
        description: 'Switches between panels of content, with four variants, icons, badges, closable and lazy panels.' },
      { slug: 'toolbar', name: 'Toolbar', tag: 'Toolbar', source: UI.Toolbar, examples: load('Toolbar'),
        description: 'A bar for a section title with its actions, search or tabs.' },
      { slug: 'footer', name: 'Footer', tag: 'Footer', source: UI.Footer, examples: load('Footer'),
        description: 'A page footer with link columns, a newsletter form and a theme switcher.' },
    ],
  },
  {
    title: 'Data display',
    items: [
      { slug: 'table', name: 'Table', tag: 'Table', source: UI.Table, examples: load('Table'),
        related: [
          { tag: 'TableHead', source: UI.TableHead }, { tag: 'TableBody', source: UI.TableBody },
          { tag: 'TableRow', source: UI.TableRow }, { tag: 'Th', source: UI.Th }, { tag: 'Td', source: UI.Td },
          { tag: 'TableSkeleton', source: UI.TableSkeleton }, { tag: 'TableEmpty', source: UI.TableEmpty },
        ],
        description: 'Composable table parts with sortable headers, selectable rows, loading and empty states.' },
      { slug: 'avatar', name: 'Avatar', tag: 'Avatar', source: UI.Avatar, examples: load('Avatar'), manualApi: true,
        description: 'A picture, icon or initials that represent a person, with status and groups.' },
      { slug: 'timeline', name: 'Timeline', tag: 'Timeline', source: UI.Timeline, examples: load('Timeline'),
        related: [{ tag: 'TimelineItem', source: UI.TimelineItem }],
        description: 'Events or steps in order, vertical or horizontal.' },
      { slug: 'expansion', name: 'Expansion Panel', tag: 'Expansion', source: UI.Expansion, examples: load('Expansion'),
        description: 'Panels that expand and collapse to show and hide content.' },
      { slug: 'divider', name: 'Divider', tag: 'Divider', source: UI.Divider, examples: load('Divider'), manualApi: true,
        description: 'A line that separates content, horizontally or vertically, with optional text.' },
    ],
  },
]

export const allComponents: ComponentDoc[] = componentGroups.flatMap(g => g.items)

export interface GuidePage {
  slug: string
  name: string
  description: string
}

export const guidePages: GuidePage[] = [
  { slug: 'introduction', name: 'Introduction', description: 'What ProdevUi is and what it includes.' },
  { slug: 'installation', name: 'Installation', description: 'Add ProdevUi to a Vue 3 + Tailwind app.' },
  { slug: 'theming', name: 'Theming', description: 'Colour tokens, dark mode and global defaults.' },
  { slug: 'rtl', name: 'RTL and Dhivehi', description: 'Right-to-left layouts, the Thaana font and how direction is chosen.' },
]

/** Every page in sidebar order, for search and prev/next links */
export const allPages = [
  ...guidePages.map(p => ({ name: p.name, description: p.description, to: `/docs/${p.slug}`, group: 'Getting started' })),
  ...componentGroups.flatMap(g =>
    g.items.map(c => ({ name: c.name, description: c.description, to: `/docs/components/${c.slug}`, group: g.title })),
  ),
]

export const findComponent = (slug: string) => allComponents.find(c => c.slug === slug)
