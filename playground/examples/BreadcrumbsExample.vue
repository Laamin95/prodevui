<template>
  <div class="doc-examples">

    <!-- Basic Breadcrumbs -->
    <DocExample title="Basic Breadcrumbs" description="Simple navigation breadcrumbs with default separator.">

      <Breadcrumbs :items="basicItems" @item-click="handleItemClick" />
    </DocExample>

    <!-- With Home Icon -->
    <DocExample title="With Home Icon" description="Include a home icon as the first item.">

      <Breadcrumbs
        :items="basicItems"
        :show-home="true"
        @item-click="handleItemClick"
      />
    </DocExample>

    <!-- Custom Separators -->
    <DocExample title="Custom Separators" description="Use different separators between breadcrumb items.">

      <div class="space-y-4">
        <div>
          <p class="text-xs text-ui-text-secondary mb-2">Chevron separator:</p>
          <Breadcrumbs
            :items="basicItems"
            separator-icon="chevron-right"
          />
        </div>
        <div>
          <p class="text-xs text-ui-text-secondary mb-2">Arrow separator:</p>
          <Breadcrumbs
            :items="basicItems"
            separator-icon="arrow-right"
          />
        </div>
        <div>
          <p class="text-xs text-ui-text-secondary mb-2">Greater than separator:</p>
          <Breadcrumbs
            :items="basicItems"
            separator=">"
          />
        </div>
        <div>
          <p class="text-xs text-ui-text-secondary mb-2">Dot separator:</p>
          <Breadcrumbs
            :items="basicItems"
            separator="•"
          />
        </div>
      </div>
    </DocExample>

    <!-- With Icons -->
    <DocExample title="With Icons" description="Add icons to breadcrumb items for better visual context.">

      <Breadcrumbs
        :items="iconItems"
        :show-home="true"
        separator-icon="chevron-right"
        @item-click="handleItemClick"
      />
    </DocExample>

    <!-- Sizes -->
    <DocExample title="Sizes" description="Available in three different sizes.">

      <div class="space-y-4">
        <div>
          <p class="text-xs text-ui-text-secondary mb-2">Small:</p>
          <Breadcrumbs :items="basicItems" size="sm" />
        </div>
        <div>
          <p class="text-xs text-ui-text-secondary mb-2">Medium (default):</p>
          <Breadcrumbs :items="basicItems" size="md" />
        </div>
        <div>
          <p class="text-xs text-ui-text-secondary mb-2">Large:</p>
          <Breadcrumbs :items="basicItems" size="lg" />
        </div>
      </div>
    </DocExample>

    <!-- Variants -->
    <DocExample title="Variants" description="Different visual styles for breadcrumbs.">

      <div class="space-y-4">
        <div>
          <p class="text-xs text-ui-text-secondary mb-2">Default:</p>
          <Breadcrumbs :items="basicItems" variant="default" />
        </div>
        <div>
          <p class="text-xs text-ui-text-secondary mb-2">Muted:</p>
          <Breadcrumbs :items="basicItems" variant="muted" />
        </div>
        <div>
          <p class="text-xs text-ui-text-secondary mb-2">Bold:</p>
          <Breadcrumbs :items="basicItems" variant="bold" />
        </div>
      </div>
    </DocExample>

    <!-- Long Paths -->
    <DocExample title="Long Paths" description="Handle long navigation paths with many items.">

      <Breadcrumbs
        :items="longPathItems"
        :show-home="true"
        separator-icon="chevron-right"
        @item-click="handleItemClick"
      />
    </DocExample>

    <!-- With Truncation -->
    <DocExample title="With Truncation" description="Truncate long breadcrumb labels to prevent overflow.">

      <Breadcrumbs
        :items="truncateItems"
        :show-home="true"
        :truncate="true"
        separator-icon="chevron-right"
      />
    </DocExample>

    <!-- Disabled Items -->
    <DocExample title="Disabled Items" description="Some breadcrumb items can be disabled and non-clickable.">

      <Breadcrumbs
        :items="disabledItems"
        separator-icon="chevron-right"
        @item-click="handleItemClick"
      />
    </DocExample>

    <!-- Custom Styling -->
    <DocExample title="Custom Styling" description="Add custom classes to individual breadcrumb items.">

      <Breadcrumbs
        :items="customStyleItems"
        separator-icon="chevron-right"
        @item-click="handleItemClick"
      />
    </DocExample>

    <!-- Custom Slot -->
    <DocExample title="Custom Item Template" description="Use slots to customize how breadcrumb items are rendered.">

      <Breadcrumbs :items="basicItems" separator-icon="chevron-right">
        <template #item="{ item, index, isLast }">
          <span
            :class="[
              'inline-flex items-center gap-2 px-3 py-1 rounded-md transition-colors',
              isLast ? 'bg-primary text-white' : 'bg-color-2 text-ui-text-secondary hover:bg-color-3 cursor-pointer'
            ]"
            @click="!isLast && handleItemClick({ item, index })"
          >
            <i v-if="item.icon" :class="item.icon" />
            <span>{{ item.label }}</span>
          </span>
        </template>
      </Breadcrumbs>
    </DocExample>

    <!-- Responsive Example -->
    <DocExample title="Responsive Breadcrumbs" description="Breadcrumbs automatically wrap on smaller screens.">

      <Breadcrumbs
        :items="responsiveItems"
        :show-home="true"
        separator-icon="chevron-right"
        class="bg-color-1 p-4 rounded-lg border border-color"
      />
    </DocExample>

    <!-- Event Log -->
    <DocExample title="Event Log">
      <div class="bg-color-1 rounded-md p-4 h-32 overflow-y-auto border border-color scrollbar-thin">
        <div v-if="eventLog.length === 0" class="text-ui-text-secondary text-sm">
          Click on breadcrumb items to see events...
        </div>
        <div v-for="(log, i) in eventLog" :key="i" class="text-xs text-ui-text-secondary mb-1 font-mono">
          {{ log }}
        </div>
      </div>
      <button
        @click="eventLog = []"
        class="mt-4 px-4 py-2 text-sm bg-slate-500 text-white rounded hover:bg-slate-600"
      >
        Clear Log
      </button>
    </DocExample>

    <!-- API Reference -->
    <DocSection title="API Reference">
      <div class="space-y-6">
        <!-- Props Table -->
        <div>
          <h3 class="font-semibold text-sm mb-3 ui-text-color">Props:</h3>
          <div class="overflow-x-auto">
            <table class="min-w-full text-xs border border-color rounded-lg overflow-hidden">
              <thead class="bg-color-1">
                <tr>
                  <th class="text-left p-3 font-semibold ui-text-color border-b border-color">Prop</th>
                  <th class="text-left p-3 font-semibold ui-text-color border-b border-color">Type</th>
                  <th class="text-left p-3 font-semibold ui-text-color border-b border-color">Default</th>
                  <th class="text-left p-3 font-semibold ui-text-color border-b border-color">Description</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-color bg-color-2">
                <tr>
                  <td class="p-3 font-mono text-primary">items</td>
                  <td class="p-3 text-ui-text-secondary">Array</td>
                  <td class="p-3 text-ui-text-secondary">required</td>
                  <td class="p-3 text-ui-text-secondary">Array of breadcrumb items</td>
                </tr>
                <tr>
                  <td class="p-3 font-mono text-primary">separator</td>
                  <td class="p-3 text-ui-text-secondary">String</td>
                  <td class="p-3 text-ui-text-secondary">'/'</td>
                  <td class="p-3 text-ui-text-secondary">Separator character</td>
                </tr>
                <tr>
                  <td class="p-3 font-mono text-primary">separatorIcon</td>
                  <td class="p-3 text-ui-text-secondary">String</td>
                  <td class="p-3 text-ui-text-secondary">''</td>
                  <td class="p-3 text-ui-text-secondary">Icon class for separator</td>
                </tr>
                <tr>
                  <td class="p-3 font-mono text-primary">showHome</td>
                  <td class="p-3 text-ui-text-secondary">Boolean</td>
                  <td class="p-3 text-ui-text-secondary">false</td>
                  <td class="p-3 text-ui-text-secondary">Show home icon</td>
                </tr>
                <tr>
                  <td class="p-3 font-mono text-primary">homeIcon</td>
                  <td class="p-3 text-ui-text-secondary">String</td>
                  <td class="p-3 text-ui-text-secondary">'home'</td>
                  <td class="p-3 text-ui-text-secondary">Home icon class</td>
                </tr>
                <tr>
                  <td class="p-3 font-mono text-primary">size</td>
                  <td class="p-3 text-ui-text-secondary">String</td>
                  <td class="p-3 text-ui-text-secondary">'md'</td>
                  <td class="p-3 text-ui-text-secondary">sm | md | lg</td>
                </tr>
                <tr>
                  <td class="p-3 font-mono text-primary">variant</td>
                  <td class="p-3 text-ui-text-secondary">String</td>
                  <td class="p-3 text-ui-text-secondary">'default'</td>
                  <td class="p-3 text-ui-text-secondary">default | muted | bold</td>
                </tr>
                <tr>
                  <td class="p-3 font-mono text-primary">truncate</td>
                  <td class="p-3 text-ui-text-secondary">Boolean</td>
                  <td class="p-3 text-ui-text-secondary">false</td>
                  <td class="p-3 text-ui-text-secondary">Truncate long labels</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Item Object Structure -->
        <div>
          <h3 class="font-semibold text-sm mb-3 ui-text-color">Item Object:</h3>
          <div class="p-4 bg-color-1 rounded-lg border border-color">
            <pre class="text-xs overflow-x-auto"><code>{
  label: 'Item Label',      // Required
  href: '/path',            // Optional URL
  icon: 'home',      // Optional icon class
  disabled: false,          // Optional disabled state
  class: 'custom-class'     // Optional custom CSS class
}</code></pre>
          </div>
        </div>

        <!-- Events -->
        <div>
          <h3 class="font-semibold text-sm mb-3 ui-text-color">Events:</h3>
          <div class="space-y-2 text-sm">
            <div class="p-3 bg-color-1 rounded border border-color">
              <code class="font-mono text-primary">@item-click</code>
              <p class="text-xs text-ui-text-secondary mt-1">Emitted when a breadcrumb item is clicked</p>
            </div>
          </div>
        </div>

        <!-- Slots -->
        <div>
          <h3 class="font-semibold text-sm mb-3 ui-text-color">Slots:</h3>
          <div class="space-y-2 text-sm">
            <div class="p-3 bg-color-1 rounded border border-color">
              <code class="font-mono text-primary">#item="{ item, index, isLast }"</code>
              <p class="text-xs text-ui-text-secondary mt-1">Custom item template</p>
            </div>
            <div class="p-3 bg-color-1 rounded border border-color">
              <code class="font-mono text-primary">#separator</code>
              <p class="text-xs text-ui-text-secondary mt-1">Custom separator template</p>
            </div>
          </div>
        </div>
      </div>
    </DocSection>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Breadcrumbs } from '../../src/index'

const eventLog = ref([])

// Basic items
const basicItems = [
  { label: 'Home', href: '/' },
  { label: 'Products', href: '/products' },
  { label: 'Electronics', href: '/products/electronics' },
  { label: 'Laptops' }
]

// Items with icons
const iconItems = [
  { label: 'Dashboard', href: '/dashboard', icon: 'chart-bar' },
  { label: 'Settings', href: '/settings', icon: 'cog-6-tooth' },
  { label: 'Profile', href: '/settings/profile', icon: 'user' },
  { label: 'Security', icon: 'shield-check' }
]

// Long path
const longPathItems = [
  { label: 'Root', href: '/' },
  { label: 'Level 1', href: '/level1' },
  { label: 'Level 2', href: '/level1/level2' },
  { label: 'Level 3', href: '/level1/level2/level3' },
  { label: 'Level 4', href: '/level1/level2/level3/level4' },
  { label: 'Current Page' }
]

// Truncate items
const truncateItems = [
  { label: 'Home', href: '/' },
  { label: 'Very Long Category Name That Should Be Truncated', href: '/category' },
  { label: 'Another Extremely Long Subcategory Name', href: '/category/subcategory' },
  { label: 'Current Item With Very Long Name' }
]

// Disabled items
const disabledItems = [
  { label: 'Home', href: '/' },
  { label: 'Disabled Section', href: '/disabled', disabled: true },
  { label: 'Active Section', href: '/active' },
  { label: 'Current Page' }
]

// Custom style items
const customStyleItems = [
  { label: 'Home', href: '/', class: 'text-primary font-bold' },
  { label: 'Important', href: '/important', class: 'text-error' },
  { label: 'Warning', href: '/warning', class: 'text-warning' },
  { label: 'Current' }
]

// Responsive items
const responsiveItems = [
  { label: 'Home', href: '/' },
  { label: 'Documentation', href: '/docs' },
  { label: 'Components', href: '/docs/components' },
  { label: 'Navigation', href: '/docs/components/navigation' },
  { label: 'Breadcrumbs' }
]

// Event handlers
function handleItemClick(event) {
  addLog(`Breadcrumb clicked: ${event.item.label} (index: ${event.index})`)
}

function addLog(message) {
  eventLog.value.unshift(`[${new Date().toLocaleTimeString()}] ${message}`)
  if (eventLog.value.length > 20) {
    eventLog.value.pop()
  }
}
</script>