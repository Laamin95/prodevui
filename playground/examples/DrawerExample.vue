<template>
  <div class="doc-examples">
    <DocExample title="Basic Drawer" description="A panel that slides in from the edge of the screen. It closes on Esc, on the close button or on a click outside, and it keeps keyboard focus inside while open.">
      <Button prepend-icon="eye" @click="basic = true">View employee</Button>

      <Drawer v-model="basic" title="Aisha Rasheed" subtitle="Senior engineer · Engineering">
        <div class="space-y-5 text-sm">
          <div class="flex items-center gap-3">
            <Avatar name="Aisha Rasheed" size="lg" />
            <div>
              <p class="font-medium">aisha@prodev.mv</p>
              <p class="ui-text-secondary">Joined March 2021</p>
            </div>
          </div>
          <Divider />
          <dl class="grid grid-cols-2 gap-y-3">
            <dt class="ui-text-secondary">Projects</dt><dd>4 active</dd>
            <dt class="ui-text-secondary">Leave balance</dt><dd>12 days</dd>
            <dt class="ui-text-secondary">Reports to</dt><dd>Hassan Zahir</dd>
          </dl>
        </div>
      </Drawer>
    </DocExample>

    <DocExample title="Locations" description="Slide in from any edge. size sets the width for left and right drawers, and the height for top and bottom.">
      <div class="flex flex-wrap gap-3">
        <Button v-for="loc in ['left', 'right', 'top', 'bottom']" :key="loc" variant="outlined" @click="openAt(loc)">
          {{ loc }}
        </Button>
      </div>

      <Drawer
        v-model="edge"
        :location="location"
        :size="location === 'left' || location === 'right' ? 320 : 260"
        :title="`From the ${location}`"
      >
        <p class="text-sm ui-text-secondary">Bottom drawers work well as action sheets on phones.</p>
      </Drawer>
    </DocExample>

    <DocExample title="Form with Footer" description="The footer slot stays fixed while the content scrolls. Set persistent so a stray click outside doesn't throw away what was typed.">
      <Button prepend-icon="plus" @click="form = true">New task</Button>

      <Drawer v-model="form" title="New task" :size="440" persistent>
        <div class="space-y-4">
          <InputText id="drawer-task-title" v-model="task.title" label="Title" placeholder="e.g. Review structural drawings" />
          <Select id="drawer-task-assignee" v-model="task.assignee" label="Assignee" :items="['Aisha Rasheed', 'Hassan Zahir', 'Mariyam Shifa']" />
          <Textarea id="drawer-task-notes" v-model="task.notes" label="Notes" :rows="4" />
        </div>
        <template #footer="{ close }">
          <Button variant="text" @click="close">Cancel</Button>
          <Button :disabled="!task.title" @click="save(close)">Create task</Button>
        </template>
      </Drawer>
    </DocExample>

    <DocExample title="Without Scrim" description="Turn off the scrim to keep the page usable behind the drawer, for example a filter panel next to a list.">
      <Button variant="tonal" prepend-icon="funnel" @click="filters = !filters">{{ filters ? 'Hide' : 'Show' }} filters</Button>

      <Drawer v-model="filters" title="Filters" :scrim="false" :lock-scroll="false" :size="300">
        <div class="space-y-3">
          <Checkbox v-model="status" value="active" label="Active" />
          <Checkbox v-model="status" value="on-hold" label="On hold" />
          <Checkbox v-model="status" value="completed" label="Completed" />
        </div>
      </Drawer>
    </DocExample>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const basic = ref(false)
const edge = ref(false)
const location = ref('right')
const openAt = loc => { location.value = loc; edge.value = true }

const form = ref(false)
const task = ref({ title: '', assignee: null, notes: '' })
function save(close) {
  close()
  task.value = { title: '', assignee: null, notes: '' }
}

const filters = ref(false)
const status = ref(['active'])
</script>
