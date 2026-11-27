<template>
  <div class="doc-examples">
    <DocExample title="Basic Table" description="Compose a table from Table, TableHead, TableBody, TableRow, Th and Td. Td takes align, muted and mono for common cell styles.">
      <Table>
        <TableHead>
          <TableRow>
            <Th>Invoice</Th>
            <Th>Project</Th>
            <Th>Status</Th>
            <Th align="right">Amount (MVR)</Th>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow v-for="inv in invoices" :key="inv.id">
            <Td mono>{{ inv.id }}</Td>
            <Td>{{ inv.project }}</Td>
            <Td><Badge :variant="statusVariant[inv.status]" size="sm">{{ inv.status }}</Badge></Td>
            <Td align="right" class="tabular-nums">{{ inv.amount.toLocaleString() }}</Td>
          </TableRow>
        </TableBody>
      </Table>
    </DocExample>

    <DocExample title="Sortable Columns" description="Th shows a sort indicator when sortable is set and emits sort when clicked. Sorting the rows is up to you.">
      <Table>
        <TableHead>
          <TableRow>
            <Th sortable :sort-direction="sortKey === 'name' ? sortDir : null" @sort="sortBy('name')">Employee</Th>
            <Th sortable :sort-direction="sortKey === 'department' ? sortDir : null" @sort="sortBy('department')">Department</Th>
            <Th sortable align="right" :sort-direction="sortKey === 'hours' ? sortDir : null" @sort="sortBy('hours')">Hours this week</Th>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow v-for="p in sortedPeople" :key="p.name">
            <Td>
              <div class="flex items-center gap-3">
                <Avatar :name="p.name" size="sm" />
                <span class="font-medium">{{ p.name }}</span>
              </div>
            </Td>
            <Td muted>{{ p.department }}</Td>
            <Td align="right" class="tabular-nums">{{ p.hours }}</Td>
          </TableRow>
        </TableBody>
      </Table>
    </DocExample>

    <DocExample title="Selectable Rows" description="TableRow's selected prop highlights a row. Pair it with checkboxes for bulk actions.">
      <div class="mb-3 flex min-h-8 items-center gap-3 text-sm">
        <span class="ui-text-secondary">{{ selected.length }} of {{ people.length }} selected</span>
        <Button v-if="selected.length" size="xs" variant="tonal" color="danger" prepend-icon="trash">Remove</Button>
      </div>
      <Table>
        <TableHead>
          <TableRow>
            <Th class="w-10">
              <Checkbox
                :model-value="allSelected"
                :indeterminate="selected.length > 0 && !allSelected"
                aria-label="Select all"
                @update:model-value="toggleAll"
              />
            </Th>
            <Th>Employee</Th>
            <Th>Department</Th>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow v-for="p in people" :key="p.name" :selected="selected.includes(p.name)">
            <Td><Checkbox v-model="selected" :value="p.name" :aria-label="`Select ${p.name}`" /></Td>
            <Td class="font-medium">{{ p.name }}</Td>
            <Td muted>{{ p.department }}</Td>
          </TableRow>
        </TableBody>
      </Table>
    </DocExample>

    <DocExample title="Loading State" description="TableSkeleton fills the body with placeholder rows while data loads.">
      <div class="mb-3">
        <Button size="sm" variant="outlined" prepend-icon="arrow-path" :loading="loading" @click="reload">Reload</Button>
      </div>
      <Table>
        <TableHead>
          <TableRow>
            <Th>Task</Th>
            <Th>Assignee</Th>
            <Th>Due</Th>
            <Th align="right">Progress</Th>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableSkeleton v-if="loading" :cols="4" :rows="4" />
          <template v-else>
            <TableRow v-for="t in tasks" :key="t.task">
              <Td class="font-medium">{{ t.task }}</Td>
              <Td muted>{{ t.assignee }}</Td>
              <Td muted>{{ t.due }}</Td>
              <Td align="right"><Progress :model-value="t.progress" size="xs" class="ml-auto max-w-24" /></Td>
            </TableRow>
          </template>
        </TableBody>
      </Table>
    </DocExample>

    <DocExample title="Empty State" description="TableEmpty spans every column with an icon and message. Put actions in its default slot.">
      <Table>
        <TableHead>
          <TableRow>
            <Th>Document</Th>
            <Th>Uploaded by</Th>
            <Th>Date</Th>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableEmpty :colspan="3" message="No documents uploaded for this project yet.">
            <Button size="sm" prepend-icon="arrow-up-tray" class="mt-2">Upload document</Button>
          </TableEmpty>
        </TableBody>
      </Table>
    </DocExample>

    <DocExample title="With Pagination" description="Slice the rows yourself and drive the page with Pagination.">
      <Table>
        <TableHead>
          <TableRow>
            <Th>#</Th>
            <Th>Leave request</Th>
            <Th>Days</Th>
          </TableRow>
        </TableHead>
        <TableBody>
          <TableRow v-for="r in pagedLeave" :key="r.id">
            <Td mono muted>{{ r.id }}</Td>
            <Td>{{ r.name }}</Td>
            <Td class="tabular-nums">{{ r.days }}</Td>
          </TableRow>
        </TableBody>
      </Table>
      <div class="mt-4 flex justify-end">
        <Pagination v-model="page" :total-pages="Math.ceil(leave.length / perPage)" size="sm" />
      </div>
    </DocExample>
  </div>
</template>

<script setup>
import { computed, ref } from 'vue'

const invoices = [
  { id: 'INV-1042', project: 'Hulhumalé housing phase 3', status: 'Paid', amount: 184500 },
  { id: 'INV-1043', project: 'Malé harbour survey', status: 'Pending', amount: 42750 },
  { id: 'INV-1044', project: 'Addu school extension', status: 'Overdue', amount: 96200 },
  { id: 'INV-1045', project: 'Kulhudhuffushi clinic fit-out', status: 'Draft', amount: 15800 },
]
const statusVariant = { Paid: 'success', Pending: 'warning', Overdue: 'error', Draft: 'default' }

const people = [
  { name: 'Aisha Rasheed', department: 'Engineering', hours: 38 },
  { name: 'Ibrahim Naseem', department: 'Finance', hours: 41 },
  { name: 'Mariyam Shifa', department: 'Design', hours: 29 },
  { name: 'Hassan Zahir', department: 'Engineering', hours: 44 },
]

const sortKey = ref('name')
const sortDir = ref('asc')
function sortBy(key) {
  if (sortKey.value === key) sortDir.value = sortDir.value === 'asc' ? 'desc' : 'asc'
  else { sortKey.value = key; sortDir.value = 'asc' }
}
const sortedPeople = computed(() => {
  const dir = sortDir.value === 'asc' ? 1 : -1
  return [...people].sort((a, b) => (a[sortKey.value] > b[sortKey.value] ? dir : -dir))
})

const selected = ref(['Ibrahim Naseem'])
const allSelected = computed(() => selected.value.length === people.length)
const toggleAll = v => (selected.value = v ? people.map(p => p.name) : [])

const tasks = [
  { task: 'Structural drawings', assignee: 'Hassan Zahir', due: '2 Dec', progress: 80 },
  { task: 'Cost estimate review', assignee: 'Ibrahim Naseem', due: '5 Dec', progress: 45 },
  { task: 'Site visit report', assignee: 'Aisha Rasheed', due: '9 Dec', progress: 10 },
  { task: 'Client presentation', assignee: 'Mariyam Shifa', due: '12 Dec', progress: 0 },
]
const loading = ref(false)
function reload() {
  loading.value = true
  setTimeout(() => (loading.value = false), 1500)
}

const leave = Array.from({ length: 23 }, (_, i) => ({
  id: String(i + 1).padStart(3, '0'),
  name: ['Annual leave', 'Sick leave', 'Family responsibility', 'Hajj leave'][i % 4],
  days: (i % 5) + 1,
}))
const page = ref(1)
const perPage = 5
const pagedLeave = computed(() => leave.slice((page.value - 1) * perPage, page.value * perPage))
</script>
