<template>
  <div class="doc-examples">

    <!-- Progress: segmented rail + #dot slot + per-item card styling -->
    <DocExample title="Progress (segmented rail, custom dots)" description="segmented draws the rail as a separate run beneath each dot instead of one element behind the whole list, so an item can colour its own run through item.lineClass — the line itself then shows how far things have got, and it stops at the last dot rather than running on. The #dot slot replaces the dot outright, for a tick, an icon or a number; pass dot-size as the pixel size of whatever it renders so the rail and the cards stay lined up with it. Click a stage below to see item.cardStyle mark it — use cardStyle rather than cardClass for background and border colour, since the component sets the card background as an inline style.">

      

      <Timeline
        :items="progressItems"
        side="one"
        segmented
        condensed
        :dot-size="24"
        :gap="36"
        :elevation="0"
      >
        <template #dot="{ item, index }">
          <span
            class="w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold"
            :class="progressDot(item.state)"
          >
            <Icon v-if="item.state === 'done'" name="check" :size="13" />
            <Icon v-else-if="item.state === 'active'" name="clock" :size="13" />
            <template v-else>{{ index + 1 }}</template>
          </span>
        </template>

        <template #item="{ item }">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-sm font-semibold">{{ item.title }}</span>
            <Chip v-if="item.state === 'done'" label="Done" color="success" variant="tonal" size="small" />
            <Chip v-else-if="item.state === 'active'" label="In Progress" color="warning" variant="tonal" size="small" />
          </div>
          <p class="text-xs text-secondary mt-0.5">{{ item.content }}</p>
          <Button
            class="mt-1"
            :label="selectedStage === item.id ? 'Deselect' : 'Select'"
            variant="text"
            color="primary"
            size="xs"
            @click="selectedStage = selectedStage === item.id ? null : item.id"
          />
        </template>
      </Timeline>
    </DocExample>

    <!-- Horizontal -->
    <DocExample title="Horizontal">

      <Timeline :items="items" direction="horizontal" align="center" :elevation="1" clickable />
    </DocExample>

    <!-- Vertical, both sides (alternate) -->
    <DocExample title="Vertical (Both sides, alternate)">

      <Timeline :items="items" direction="vertical" side="both" :alternate="true" :elevation="0" clickable />
    </DocExample>

    <!-- Custom Card Slot -->
    <DocExample title="Custom Card Slot">

      <Timeline :items="items" direction="vertical" side="both" :alternate="true" :elevation="1">
        <template #default="{ item, index }">
          <div>
            <div class="timeline-title">#{{ index + 1 }} — {{ item.title }}</div>
            <div v-if="item.time" class="timeline-time">{{ item.time }}</div>
            <div class="timeline-content">Custom slot content: {{ item.content }}</div>
          </div>
        </template>
      </Timeline>
    </DocExample>

    <!-- Vertical, one side (LTR/RTL aware) -->
    <DocExample title="Vertical (One side)">

      <Timeline :items="items" direction="vertical" side="one" :elevation="3" clickable condensed />
    </DocExample>

    <!-- Vertical, one side (LTR/RTL aware) -->
    <DocExample title="Vertical (One side, RTL)"><div dir="rtl">

      <Timeline class="dhivehi" :rtl="true" :items="dhivehiItems" direction="vertical" side="one" :elevation="1" clickable condensed />
    </div></DocExample>
  </div>
</template>
<script setup lang="ts">
  import { type TimelineItem, Timeline } from '../../src/index'
  import { computed, ref } from 'vue'

  // ── Progress timeline ────────────────────────────────────────────────────
  // Anything extra on an item is passed straight through to the slots, so the
  // rows carry their own `state` alongside lineClass / cardStyle.

  const selectedStage = ref<number | null>(null)

  const stages = [
    { id: 1, title: 'Order placed', content: 'Payment authorised.',           state: 'done' },
    { id: 2, title: 'Packed',       content: 'Picked and boxed at the depot.', state: 'done' },
    { id: 3, title: 'In transit',   content: 'Out with the courier.',          state: 'active' },
    { id: 4, title: 'Delivered',    content: 'Awaiting hand-over.',            state: 'pending' },
  ]

  const progressItems = computed(() =>
    stages.map((s) => ({
      ...s,
      // Colours this stage's run of line — green behind what is already done.
      lineClass: s.state === 'done' ? 'bg-success/40' : 'bg-color-4',
      // Inline, so it beats the card background the component sets itself.
      cardStyle:
        selectedStage.value === s.id
          ? {
              borderColor: 'var(--primary)',
              background: 'color-mix(in srgb, var(--primary) 7%, var(--color-2))',
            }
          : undefined,
    })),
  )

  function progressDot(state: string) {
    return state === 'done'
      ? 'bg-success text-white'
      : state === 'active'
        ? 'bg-warning/20 text-warning ring-1 ring-warning'
        : 'ui-bg-color text-secondary ring-1 ring-color-4'
  }

  const items = ref<TimelineItem[]>([
    { id: 1, title: 'Project Kickoff', time: '2025-01-05', content: 'Initial meeting and scope alignment.', status: 'primary' },
    { id: 2, title: 'Design Phase', time: '2025-01-20', content: 'Wireframes and visual design completed.', status: 'info' },
    { id: 3, title: 'Development', time: '2025-02-10', content: 'Core features implemented and tested.', status: 'success' },
    { id: 4, title: 'UAT', time: '2025-03-01', content: 'User acceptance tests and fixes.', status: 'warning' },
    { id: 5, title: 'Launch', time: '2025-03-15', content: 'Production release and monitoring.', status: 'primary' }
  ])

  const dhivehiItems = ref<TimelineItem[]>([
    { id: 1, title: 'ފުރަތަމަ މަރުހަލާ', time: '2025-01-05', content: 'ފުރަތަމަ މަރުހަލާގެ ހިންގިކަންކަން', status: 'success' },
    { id: 2, title: 'ދެވަނަ މަރުހަލާ', time: '2025-01-20', content: 'ދެވަނަ މަރުހަލާގެ ހިންގިކަންކަން', status: 'success' },
    { id: 3, title: 'ތިންވަނަ މަރުހަލާ', time: '2025-02-10', content: 'ތިންވަނަ މަރުހަލާގެ ހިންގިކަންކަން', status: 'success' },
    { id: 4, title: 'ހަތަރުވަނަ މަރުހަލާ', time: '2025-03-01', content: 'ހަތަރުވަނަ މަރުހަލާގެ ހިންގިކަންކަން', status: 'success' },
    { id: 5, title: 'ފަސްވަނަ މަރުހަލާ', time: '2025-03-15', content: 'ފަސްވަނަ މަރުހަލާގެ ހިންގިކަންކަން', status: 'success' }
  ])
</script>
<style scoped></style>
