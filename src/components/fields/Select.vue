<template>
  <div ref="triggerRef" v-on-click-outside="clickOutsideBinding" :class="['relative group', width, margin]">
    <Base
      v-bind="baseProps"
      :model-value="modelValue"
      @update:model-value="handleUpdate"
      :dir="computedDir"
      :lang="computedLang"
      :label="label"
      :prepend="prepend"
      :append="append"
      :isOpen="isOpen"
      :focused="isFocused"
      :size="size"
      @click="toggleOpen"
      :disabled="disabled"
      :readonly="readonly"
      :required="required"
      :bg="bg"
      :border="border"
      :text-color="textColor"
      :rounded="rounded"
      :width="width"
      :hint="hint"
      :persistent-hint="!!hint"
      :rules="rules"
      @click:clear="clear"
    >
      <template #control="{ attrs, events }">
        <div :class="['flex', 'items-center', 'gap-2', 'justify-between', 'w-full','h-full']">

          <!--
            Search input.

            @click.stop is load-bearing: this input sits INSIDE Base, whose root
            carries the @click="toggleOpen" below. Without .stop, clicking the
            search box to type in it bubbles up and toggles the menu shut again —
            the label drops back to its resting position and the text being typed
            lands on top of it. Clicking the box always opens, never toggles.
          -->
          <input
            ref="searchInputRef"
            v-model="searchQuery"
            :id="attrs.id"
            :disabled="attrs.disabled"
            :required="attrs.required"
            :dir="attrs.dir"
            type="text"
            size="1"
            :placeholder="!searchQuery && (multiple ? !selectedValues.length : !selectedLabel) && (isFocused || !label) ? placeholder : ''"
            :class="inputClasses"
            @click.stop="openMenu"
            @input="handleSearchInput"
            @focus="handleFocus"
            @blur="handleBlur"
            @keydown.enter="handleEnter"
          />

          <!-- Single select label -->
          <div v-if="!selectedLabel && !multiple && !searchQuery && !label"
              :class="['absolute start-0 end-8 px-3 truncate pointer-events-none text-gray-400',]">
              {{ placeholder }}
          </div>
          <div v-if="selectedLabel && !multiple && !searchQuery"
              :class="['absolute start-0 end-8 px-3 truncate pointer-events-none',]">
              {{ selectedLabel }}
          </div>

          <!-- Multi-select badges — absolute but anchored from left-3 to align with px-3 padding -->
          <div v-if="multiple && selectedValues.length > 0 && !searchQuery"
               class="absolute inset-y-0 start-3 end-14 flex items-center gap-1 overflow-hidden">
              <!-- Single badge -->
              <template v-if="selectedValues.length < 2">
                  <div v-for="value in selectedValues" :key="value">
                      <div :class="[`px-2 py-0.5 text-xs flex items-center gap-1 border border-dashed whitespace-nowrap`, textColor, border, rounded ? roundedMap[rounded] : '']">
                          <div class="truncate max-w-[100px]">{{ getDisplayTextForValue(value) }}</div>
                          <Icon @click.stop="removeValue(value)" name="x-mark" type="outline" size="10" color="text-current" />
                      </div>
                  </div>
              </template>
              <!-- Count badge (2+) -->
              <template v-else>
                  <div :class="[`px-2 py-0.5 text-xs flex items-center gap-1 border border-dashed whitespace-nowrap flex-shrink-0`, textColor, border, rounded ? roundedMap[rounded] : '']">
                      <div>{{ selectedValues.length }} selected</div>
                  </div>
              </template>
          </div>
        </div>
      </template>

      <template #append>
        <Icon
          v-if="!append"
          name="chevron-down"
          type="outline"
          size="16"
          color="text-input-border"
          :class="['transition-transform duration-200', isOpen ? 'rotate-180' : '']"
        />
        <Icon v-else :name="append" type="outline" size="16" color="text-input-border" />
      </template>
    </Base>
    <Teleport to="body">
    <Transition name="fade">
      <div
        ref="dropdownRef"
        v-if="isOpen"
        v-bind="teleportAttrs"
        :class="[
          'shadow-lg z-[9999] overflow-hidden',
          bg ?? 'ui-bg-color',
          border ? 'border ' + border : 'border border-color',
          rounded ? roundedMap[rounded] : 'rounded-lg',
          menuClass
        ]"
        :style="{ ...dropdownPositionStyle, ...menuStyle }"
      >
        <ul class="p-1.5">
          <!-- No items found -->
          <li :class="['px-2.5 py-1.5 ui-text-secondary text-center text-sm rounded-lg']" v-if="filteredItems.length === 0">
            <slot name="no-data">No items found</slot>
          </li>

          <!-- Items list -->
          <li
            v-for="(item, index) in filteredItems"
            :key="getItemValue(item)"
            @mousedown="(e) => { e.preventDefault(); handleSelect(item); }"
            :class="[
              'px-2.5 py-1.5 cursor-pointer transition flex items-center text-sm rounded-lg ui-text-color',
              isSelected(getItemValue(item)) ? selectedItemClass || 'bg-primary/10 text-primary font-medium' : itemClass || 'hover:bg-color-1',
              itemHoverClass
            ]"
          >
            <slot name="item" :item="item" :index="index" :selected="isSelected(getItemValue(item))">
              <div class="flex items-center gap-2 w-full">
                <!-- Checkbox for multi-select -->
                 <Checkbox 
                    v-if="multiple"
                    :model-value="isSelected(getItemValue(item))"
                    :value="index"
                    :label="getItemTitle(item)"
                    :required="false"
                    :error="false"
                    @click.stop
                />
                <!-- <input v-if="multiple" type="checkbox" :checked="isSelected(getItemValue(item))" class="cursor-pointer" /> -->

                <!-- Item content -->
                <span v-if="!multiple" class="flex-1">{{ getItemTitle(item) }}</span>

                <!-- Check icon for single select -->
                <svg
                  v-if="!multiple && isSelected(getItemValue(item))"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke-width="2"
                  stroke="text-input-text"
                  class="w-4 h-4"
                >
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
            </slot>
          </li>
        </ul>
      </div>
    </Transition>
    </Teleport>
  </div>
</template>
<script setup>
  import { ref, computed, watch, nextTick, inject, onMounted } from 'vue'
  import { roundedMap } from '../../lib/componentConfig'
  import { getDefault } from '../../lib/config'
  import { Base, Checkbox } from '../../'
  // import Base from '@/components/fields/Base.vue'
  // import Icon from '@/components/icons/Icon.vue'
  import { vOnClickOutside } from '@vueuse/components'
  import { useTeleportDir } from '../../lib/core/useTeleportDir'
  // import Checkbox from '@/components/fields/Checkbox.vue'


  const emit = defineEmits(['update:modelValue', 'change', 'select', 'clear', 'open', 'close', 'focus', 'blur', 'enter', 'search'])

  const searchQuery = ref('')
  const searchInputRef = ref(null)
  const triggerRef = ref(null)
  const dropdownRef = ref(null)
  const dropdownPositionStyle = ref({ position: 'fixed' })
  const localValue = ref('')
  const isFocused = ref(false)
  const loading = ref(false)
  const error = ref(null)
  const fetchedItems = ref([])
  const checkbox = ref([])

  const props = defineProps({
    modelValue: {
      type: [String, Number, Array], // Added Array back for multiple selection
      default: ''
    },
    label: { type: [Object, String], default: '' },
    dir: { type: String, default: '' },
    placeholder: { type: String, default: 'Search...' },
    prepend: { type: String, default: '' },
    append: { type: String, default: '' },
    url: { type: String, default: '' },
    items: { type: Array, default: () => [] },
    itemTitle: { type: [String], default: 'title' }, // Changed default from 'title' to 'text' to match your data
    itemValue: { type: String, default: 'value' },
    multiple: { type: Boolean, default: false },
    searchable: { type: Boolean, default: false },
    clearable: { type: Boolean, default: true },
    disabled: { type: Boolean, default: false },
    // Singular form. Must be declared or it never reaches Base: the forwarding

    // below (and v-bind="$props") only sees declared props.

    errorMessage: { type: [String, Array], default: '' },

    errorMessages: { type: Array, default: () => [] },
    rounded: { type: String, default: () => getDefault('Select', 'rounded') },
    size: { type: String },
    border: { type: String },
    textColor: { type: String },
    menuClass: { type: String, default: '' },
    menuStyle: { type: Object, default: () => ({}) },
    dropdownWidth: { type: String, default: '' },
    itemClass: { type: String, default: '' },
    itemHoverClass: { type: String, default: '' },
    selectedItemClass: { type: String, default: '' },
    bg: { type: String },
    returnObject: { type: Boolean, default: false },
    readonly: { type: Boolean, default: false },
    required: { type: Boolean, default: false },
    width: { type: String, default: 'w-full' },
    margin: { type: String, default: '' },
    hint: { type: String, default: '' },
    lang: { type: String },
    rules: { type: Array, default: () => [] }, 
    eager: { type: Boolean, default: false },
    cacheItems: { type: Boolean, default: true }
  })

  // Inject dir from parent Card (if exists)
  const cardDir = inject('parentDir', '')
  const cardLang = inject('parentLang', '')
  const formContext = inject('formContext', null)
  const api = inject('api', null)

  // Use component's dir if provided, otherwise use card's dir
  const computedDir = computed(() => props.dir || cardDir)
  const computedLang = computed(() => props.lang || cardLang)

  // Filter props to only pass Base-compatible props to Base component
  const baseProps = computed(() => {
    const basePropsKeys = ['modelValue', 'label', 'dir', 'placeholder', 'prepend', 'append', 'disabled', 'readonly', 'required', 'clearable', 'multiple', 'errorMessages', 'rounded', 'size', 'border', 'textColor', 'bg', 'width', 'hint', 'lang', 'rules', 'error', 'errorMessage', 'messages', 'hideDetails', 'id', 'height', 'margin', 'hover', 'focus', 'bgColorVariant', 'borderColorVariant', 'textColorVariant', 'labelTextSize', 'iconType', 'labelTextColor']
    const result = {}
    basePropsKeys.forEach(key => {
      if (key in props) result[key] = props[key]
    })
    return result
  })

  const isOpen = ref(false)

  // Built here, not inline in the template: the template auto-unwraps refs, so an
  // inline `{ ignore: [dropdownRef] }` would capture `null` (the directive reads its
  // options once, at mount, before the menu exists). Clicks inside the teleported
  // menu then counted as "outside" and closed it after every multi-select pick.
  const clickOutsideBinding = [(e) => handleClickOutside(e), { ignore: [dropdownRef] }]

  // The menu is teleported to <body>: carry the field's direction, language and font with it
  const { sync: syncDir, teleportAttrs } = useTeleportDir(triggerRef, () => ({ dir: computedDir.value, lang: computedLang.value }))
  watch(isOpen, open => { if (open) syncDir() }, { flush: 'sync' })

  const computedItems = computed(() => {
    if (props.url && fetchedItems.value.length > 0) {
      return fetchedItems.value
    }
    return props.items
  })

  const fetchItems = async () => {
    if (!props.url) return
    if (props.cacheItems && fetchedItems.value.length > 0) return

    loading.value = true
    error.value = null

    try {
      let response
      
      if (api) {
        response = await api.get(props.url)
      } else {
        const res = await fetch(props.url)
        if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`)
        response = { data: await res.json() }
      }

      const data = response.data

      // Auto-detect array in response
      let items = null
      
      if (Array.isArray(data)) {
        items = data
      } else if (data.data && Array.isArray(data.data)) {
        items = data.data
      } else if (data.items && Array.isArray(data.items)) {
        items = data.items
      } else if (data.results && Array.isArray(data.results)) {
        items = data.results
      } else {
        // Find first array property
        for (const key in data) {
          if (Array.isArray(data[key])) {
            items = data[key]
            break
          }
        }
      }

      if (!items) {
        throw new Error('No array found in response')
      }

      fetchedItems.value = items
      
    } catch (err) {
      console.error('Error fetching items:', err)
      error.value = err.message || 'Failed to load items'
    } finally {
      loading.value = false
    }
  }

  onMounted(() => {
    if (props.eager && props.url) {
      fetchItems()
    }
  })


    const handleFocus = (event) => {
        isFocused.value = true
        emit('focus', event)
    }

    const handleBlur = (event) => {
        isFocused.value = false
        emit('blur', event)
    }

  const handleUpdate = val => {
    emit('update:modelValue', val)
  }

  const handleInput = e => {
    emit('update:modelValue', e.target.value)
  }

    const handleEnter = (event) => {
        emit('enter', props.modelValue)
        emit('search', props.modelValue)
    }

    const clear = () => {
        // delegate so multi-selects clear to [] rather than '' — see clearSelection
        clearSelection()
        searchInputRef.value?.focus()
    }

  // Input classes
  const inputClasses = computed(() => [
    'bg-transparent outline-none border-none flex-1 min-w-0 max-w-auto',
    'placeholder:text-neutral-300',
    'focus:outline-none',
    // For multiple select with badges, make input flexible to fit remaining space
    props.multiple && selectedValues.value.length > 0 ? 'flex-1 min-w-0' : 'w-full',
    !props.multiple && selectedLabel.value && !searchQuery.value ? 'text-transparent' : '',
    !props.searchable ? 'no-caret invisible cursor-pointer' : 'cursor-text',
  ])

  const selectedValues = computed(() => {
    if (props.multiple) {
      return Array.isArray(props.modelValue) ? props.modelValue : []
    }
    return (props.modelValue !== null && props.modelValue !== undefined) ? [props.modelValue] : []
  })

  const selectedLabel = computed(() => {
    const selected = computedItems.value.find(item => String(getItemValue(item)) === String(props.modelValue))
    return selected ? getItemTitle(selected) : ''
  })

  const displayValue = computed(() => {
    if (props.multiple) {
      return selectedValues.value.length > 0 ? `${selectedValues.value.length} selected` : ''
    }
    return selectedLabel.value
  })

  const filteredItems = computed(() => {
    if (!searchQuery.value) {
      return computedItems.value
    }
    return computedItems.value.filter(item => {
      const title = getItemTitle(item)
      return title.toLowerCase().includes(searchQuery.value.toLowerCase())
    })
  })

  const getItemTitle = item => {
    if (!item) return ''
    if (typeof item === 'string' || typeof item === 'number') return item.toString()
    if (typeof props.itemTitle === 'function') return props.itemTitle(item)
    return item[props.itemTitle] || ''
  }

  const getItemValue = item => {
    if (!item) return ''
    if (typeof item === 'string' || typeof item === 'number') return item
    if (typeof props.itemValue === 'function') return props.itemValue(item)
    const val = item[props.itemValue]
    return val !== undefined ? val : item
  }

  const getDisplayTextForValue = value => {
    const item = computedItems.value.find(item => String(getItemValue(item)) === String(value))
    return item ? getItemTitle(item) : value.toString()
  }

  const isSelected = value => {
    return selectedValues.value.some(v => String(v) === String(value))
  }

  const handleSelect = item => {
    const value = props.returnObject ? item : getItemValue(item)

    if (props.multiple) {
      let newValues = [...selectedValues.value]
      const itemValue = getItemValue(item)

      const index = newValues.findIndex(v => String(v) === String(itemValue))

      if (index > -1) {
        newValues.splice(index, 1)
      } else {
        newValues.push(itemValue)
      }

      emit('update:modelValue', newValues)
    } else {
      emit('update:modelValue', value)
      emit('change', value)
      emit('select', item)
      isOpen.value = false
      searchQuery.value = ''
    }
  }

  const handleClickOutside = (event) => {
    if (!props.multiple) {
      close()
      return
    }
    close()
  }

  const removeValue = value => {
    if (props.multiple) {
      const newValues = selectedValues.value.filter(v => String(v) !== String(value))
      emit('update:modelValue', newValues)
      emit('change', newValues)
    }
  }

  const clearSelection = () => {
    const newValue = props.multiple ? [] : ''
    emit('update:modelValue', newValue)
    emit('change', newValue)
    emit('clear')
  }

  // Opens, or does nothing if already open. The search box uses this rather
  // than toggleOpen so that clicking into it can never close the menu.
  const openMenu = async () => {
    if (props.disabled || isOpen.value) return

    isOpen.value = true

    if (props.url && !props.eager) {
      await fetchItems()
    }

    emit('open')
    if (props.searchable) {
      nextTick(() => {
        searchInputRef.value?.focus()
      })
    }
  }

  const toggleOpen = async () => {
    if (props.disabled) return

    if (isOpen.value) {
      isOpen.value = false
      emit('close')
      searchQuery.value = ''
    } else {
      await openMenu()
    }
  }

  // Typing is an unambiguous intent to search, so reopen the menu if a previous
  // selection closed it while the search box still had focus.
  const handleSearchInput = () => {
    if (props.searchable && !isOpen.value) {
      openMenu()
    }
  }

  const close = () => {
    isOpen.value = false
    searchQuery.value = ''

    if (formContext?.validateOn?.value) {
      const validateOn = formContext.validateOn.value
      const shouldValidate = validateOn === 'blur' || (Array.isArray(validateOn) && validateOn.includes('blur'))

      if (shouldValidate) {
        nextTick(() => {})
      }
    }

    emit('close')
  }

  watch(isOpen, async newVal => {
    if (!newVal) {
      searchQuery.value = ''
      return
    }
    await nextTick()
    updateDropdownPosition()
  })

  function updateDropdownPosition() {
    if (!triggerRef.value) return
    const rect = triggerRef.value.getBoundingClientRect()
    const gap = 4
    const spaceBelow = window.innerHeight - rect.bottom - gap
    const spaceAbove = rect.top - gap
    const minFlipThreshold = 80 // only flip upward when fewer than 80px below

    const openUpward = spaceBelow < minFlipThreshold && spaceAbove > spaceBelow

    dropdownPositionStyle.value = {
      position: 'fixed',
      left: `${rect.left}px`,
      width: props.dropdownWidth || `${rect.width}px`,
      zIndex: 9999,
      overflowY: 'auto',
      ...(openUpward
        ? {
            bottom: `${window.innerHeight - rect.top + gap}px`,
            maxHeight: `${Math.min(spaceAbove, 240)}px`,
          }
        : {
            top: `${rect.bottom + gap}px`,
            maxHeight: `${Math.max(Math.min(spaceBelow, 240), minFlipThreshold)}px`,
          }),
    }
  }

  defineExpose({
    close,
    open: () => toggleOpen(),
    clear: clearSelection,
    refresh: fetchItems,
    focus: () => {
      if (props.searchable && isOpen.value) {
        searchInputRef.value?.focus()
      }
    }
  })
</script>

<style scoped>
  .fade-enter-active,
  .fade-leave-active {
    transition: opacity 0.2s, transform 0.2s;
  }

  .fade-enter-from,
  .fade-leave-to {
    opacity: 0;
  }
  .no-caret {
    caret-color: transparent;
  }

  @keyframes spin {
    to { transform: rotate(360deg); }
  }

  .animate-spin {
    animation: spin 1s linear infinite;
  }
</style>