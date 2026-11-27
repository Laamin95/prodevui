<template>
  <div class="doc-examples">
    <DocExample title="Usage">
    
    <SearchInput
        v-model="data.name"
        label="Name"
    />
    </DocExample>
  </div>
</template>
<script setup>

import { ref } from 'vue'
import { SearchInput } from '../../src/index'

const data = ref({
  name: ''
})

const rules = {
  required: value => !!value || 'Required.',
  min: min => value => (value && value.length >= min) || `Minimum ${min} characters.`
}

</script>