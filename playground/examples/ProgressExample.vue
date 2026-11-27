<template>
  <div class="doc-examples">
    <DocExample title="Linear Progress" description="Pass a value from 0 to max. Add a label and showValue to describe it.">
      <div class="max-w-md space-y-6">
        <Progress :model-value="62" label="Project budget used" show-value />
        <Progress :model-value="3" :max="5" label="Onboarding steps" show-value :format-value="(v, m) => `${v} of ${m}`" color="success" />
      </div>
    </DocExample>

    <DocExample title="Colors and Sizes">
      <div class="max-w-md space-y-4">
        <Progress :model-value="80" color="primary" size="xs" />
        <Progress :model-value="65" color="success" size="sm" />
        <Progress :model-value="45" color="warning" size="md" />
        <Progress :model-value="25" color="danger" size="lg" />
        <Progress :model-value="50" color="gray" size="md" rounded="none" />
      </div>
    </DocExample>

    <DocExample title="Indeterminate" description="Use when you can't tell how long something will take.">
      <div class="max-w-md space-y-4">
        <Progress indeterminate label="Syncing attendance records…" />
        <Progress indeterminate size="xs" color="info" />
      </div>
    </DocExample>

    <DocExample title="Striped and Buffer" description="Stripes can animate while work is in progress. Buffer shows a second, lighter amount behind the value.">
      <div class="max-w-md space-y-5">
        <Progress :model-value="upload" size="md" striped animated label="Uploading site-photos.zip" show-value />
        <Progress :model-value="30" :buffer="70" size="sm" label="Video: 30% watched, 70% loaded" />
        <Button size="sm" variant="outlined" @click="restart">Restart upload</Button>
      </div>
    </DocExample>

    <DocExample title="Circular Progress" description="ProgressCircular shows a value as a ring. Put any content in the middle with the default slot.">
      <div class="flex flex-wrap items-center gap-6">
        <ProgressCircular :model-value="25" size="sm" />
        <ProgressCircular :model-value="50" size="md" color="success" />
        <ProgressCircular :model-value="72" size="lg" show-value color="warning" />
        <ProgressCircular :model-value="90" size="xl" :width="6" color="danger" show-value />
        <ProgressCircular :model-value="8" :max="12" :size="72" :width="5">
          <template #default="{ value }">
            <span class="text-xs">{{ value }}/12</span>
          </template>
        </ProgressCircular>
      </div>
    </DocExample>

    <DocExample title="Spinner" description="Spinner is a small indeterminate ring for inline loading. Use color=&quot;current&quot; to match the surrounding text, for example inside a button.">
      <div class="flex flex-wrap items-center gap-6">
        <Spinner size="xs" />
        <Spinner size="sm" />
        <Spinner size="md" color="success" />
        <Spinner size="lg" color="gray" />
        <Spinner label="Loading payroll…" />
        <button class="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white">
          <Spinner size="xs" color="current" />
          Saving
        </button>
      </div>
    </DocExample>
  </div>
</template>

<script setup>
import { onBeforeUnmount, onMounted, ref } from 'vue'

const upload = ref(0)
let timer
function tick() {
  upload.value = Math.min(upload.value + Math.random() * 9, 100)
  if (upload.value >= 100) clearInterval(timer)
}
function restart() {
  clearInterval(timer)
  upload.value = 0
  timer = setInterval(tick, 400)
}
onMounted(restart)
onBeforeUnmount(() => clearInterval(timer))
</script>
