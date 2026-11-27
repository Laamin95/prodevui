<template>
  <div class="doc-examples">
    <DocExample title="Variants" description="text for lines of copy, rect for images and blocks, circle for avatars.">
      <div class="grid gap-6 sm:grid-cols-3">
        <div class="space-y-2">
          <p class="text-xs ui-text-secondary">text</p>
          <Skeleton variant="text" :lines="3" />
        </div>
        <div class="space-y-2">
          <p class="text-xs ui-text-secondary">rect</p>
          <Skeleton variant="rect" :height="72" />
        </div>
        <div class="space-y-2">
          <p class="text-xs ui-text-secondary">circle</p>
          <Skeleton variant="circle" :width="56" />
        </div>
      </div>
    </DocExample>

    <DocExample title="Animation" description="pulse fades in and out, wave sweeps a highlight across, none stays still.">
      <div class="grid gap-6 sm:grid-cols-3">
        <div class="space-y-2"><p class="text-xs ui-text-secondary">pulse</p><Skeleton variant="rect" :height="56" animation="pulse" /></div>
        <div class="space-y-2"><p class="text-xs ui-text-secondary">wave</p><Skeleton variant="rect" :height="56" animation="wave" /></div>
        <div class="space-y-2"><p class="text-xs ui-text-secondary">none</p><Skeleton variant="rect" :height="56" animation="none" /></div>
      </div>
    </DocExample>

    <DocExample title="Loading a Card" description="Compose skeletons in the shape of the content they stand in for, then swap in the real content.">
      <div class="mb-4">
        <Switch v-model="loaded" label="Show content" />
      </div>
      <div class="max-w-sm rounded-xl border border-color-3 p-4">
        <template v-if="!loaded">
          <div class="flex items-center gap-3">
            <Skeleton variant="circle" :width="40" animation="wave" />
            <div class="flex-1 space-y-2">
              <Skeleton width="45%" animation="wave" />
              <Skeleton width="30%" :height="10" animation="wave" />
            </div>
          </div>
          <Skeleton variant="rect" :height="140" class="mt-4" animation="wave" />
          <Skeleton :lines="2" class="mt-4" animation="wave" />
        </template>
        <template v-else>
          <div class="flex items-center gap-3">
            <Avatar name="Mariyam Shifa" />
            <div>
              <p class="text-sm font-medium ui-text-color">Mariyam Shifa</p>
              <p class="text-xs ui-text-secondary">Posted 2 hours ago</p>
            </div>
          </div>
          <div class="mt-4 grid h-[140px] place-items-center rounded-lg bg-color-2 text-sm ui-text-secondary">Site photo</div>
          <p class="mt-4 text-sm ui-text-color">Foundation work on block B finished a day early. Steel delivery is booked for Thursday.</p>
        </template>
      </div>
    </DocExample>

    <DocExample title="List Placeholder">
      <div class="max-w-md divide-y divide-color-3">
        <div v-for="i in 3" :key="i" class="flex items-center gap-3 py-3">
          <Skeleton variant="circle" :width="36" />
          <div class="flex-1 space-y-2">
            <Skeleton :width="`${50 + i * 10}%`" />
            <Skeleton width="35%" :height="10" />
          </div>
          <Skeleton variant="rect" :width="64" :height="24" rounded="full" />
        </div>
      </div>
    </DocExample>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const loaded = ref(false)
</script>
