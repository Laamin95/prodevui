<template>
    <div ref="containerRef" v-on-click-outside="handleClickOutside" :class="['relative', width, margin]">
    <Base v-bind="baseProps"
        :model-value="formattedDate"
        @update:model-value="handleUpdate"
        @click:clear="clearSelection"
        :dir="computedDir"
        :lang="computedLang"
        :label="label"
        :prepend="prepend || 'calendar'"
        :append="append"
        :isOpen="isOpen"
        :size="size"
        :disabled="disabled"
        :readonly="false"
        :required="required"
        :bg="bg"
        :border="border"
        :text-color="textColor"
        :rounded="rounded"
        :width="width"
        :hint="hint"
        icon-color="text-ui-text-secondary"
        :persistent-hint="!!hint"
        :rules="rules"
        :clearable="true"
    >
    <template #control="{ attrs, events }">
        <div :class="['flex-1', 'flex', 'items-center', 'gap-2', 'justify-between', 'w-full', 'h-full']">
            <!-- Editable date input -->
            <input
                ref="inputRef"
                v-model="displayValue"
                type="text"
                :placeholder="isFocused ? placeholder : ''"
                :disabled="disabled"
                :readonly="range"
                :class="[
                    'w-full bg-transparent outline-none border-none',
                    'placeholder:text-gray-400',
                    'focus:outline-none',
                    'cursor-text'
                ]"
                @click.stop
                @input="handleInputChange"
                @focus="handleFocus"
                @blur="(e) => { handleInputBlur(); events.blur(e); }"
            />
        </div>
    </template>

    <template #prepend>
        <!-- <div @click="toggleOpen" class="cursor-pointer">
            <Icon
                name="calendar"
                type="outline"
                size="16"
                class="text-input-border"
            />
        </div> -->
    </template>
    </Base>
    
    <Teleport to="body">
    <Transition name="fade">
    <div
        ref="panelRef"
        v-if="isOpen"
        v-bind="teleportAttrs"
        :class="[
            'w-fit',
            menuClass
        ]"
        :style="{ ...panelStyle, ...menuStyle }"
    >
        <!-- vue-datepicker only half-mirrors in RTL (header flips, the day grid doesn't),
             so the calendar stays left-to-right; the panel still aligns to the field's start edge -->
        <div dir="ltr" class="ui-dp-ltr">
        <VueDatePicker
            v-model="internalDate"
            inline
            :placeholder="placeholder"
            :range="range"
            :auto-apply="range ? false : autoApply"
            :multi-calendars="multiCalendars"
            :enable-time-picker="showTimePicker"
            :format="format"
            :week-picker="weekPicker"
            :month-picker="monthPicker"
            :year-picker="yearPicker"
            :min-date="minDate"
            :max-date="maxDate"
            :disabled-dates="disabledDates"
            :multi-dates="multiDates"
            :text-input="textInput"
            @update:model-value="handleDateSelect"
        />
        </div>
    </div>
    </Transition>
    </Teleport>
    </div>
</template>

<script setup>
    import { ref, computed, watch, nextTick, inject } from 'vue'
    import { roundedMap } from '../../lib/componentConfig'
    import { getDefault } from '../../lib/config'
    import { VueDatePicker } from '@vuepic/vue-datepicker'
    import '@vuepic/vue-datepicker/dist/main.css'
    import { Base } from '../../'
    import { vOnClickOutside } from '@vueuse/components'
    import { useTeleportDir } from '../../lib/core/useTeleportDir'

    const emit = defineEmits(['update:modelValue', 'change', 'clear', 'open', 'close']);

    const props = defineProps({
        modelValue: {
            type: [String, Date, Number, Array],
            default: null
        },
        label: { type: [Object, String], default: '' },
        dir: { type: String, default: '' },
        placeholder: { type: String, default: '' },
        prepend: { type: String, default: '' },
        append: { type: String, default: '' },
        disabled: { type: Boolean, default: false },
        // Singular form. Must be declared or it never reaches Base: the forwarding

        // below (and v-bind="$props") only sees declared props.

        errorMessage: { type: [String, Array], default: '' },

        errorMessages: { type: Array, default: () => [] },
        rounded: { type: String, default: () => getDefault('DatePicker', 'rounded') },
        size: { type: String },
        border: { type: String },
        textColor: { type: String },
        menuClass: { type: String, default: '' },
        menuStyle: { type: Object, default: () => ({}) },
        bg: { type: String },
        readonly: { type: Boolean, default: false },
        required: { type: Boolean, default: false },
        width: { type: String, default: '' },
        hint: { type: String, default: '' },
        lang: { type: String },
        rules: { type: Array, default: () => [] },
        format: { type: String, default: 'dd/MM/yyyy' },
        range: { type: Boolean, default: false },
        autoApply: { type: Boolean, default: true },
        multiCalendars: { type: Number },
        // What this field collects. A day with no time is the default, so
        // `type="date"` is only ever a statement of intent. Pass
        // 'datetime' (or 'datetime-local') to add the time panel, keep the time
        // in the model and show it in the field.
        type: { type: String, default: '' },
        // `default: undefined`, not `true`, on purpose. An absent Boolean prop
        // is otherwise indistinguishable from one passed as false, and telling
        // those apart is exactly what lets `type` act as the fallback. Vue
        // skips its absent-Boolean-to-false cast when a default is declared, so
        // this really does arrive as undefined.
        //
        // Read it through showTimePicker, never directly — the default moved
        // there. Passing it explicitly still wins over `type`.
        //
        // Turning this on also changes what the field emits: see toModel.
        enableTimePicker: { type: Boolean, default: undefined },
        // With autoApply on, the picker commits on every change — the date
        // click, and then each hour and minute. The panel closes on each
        // commit, which makes a time impossible to finish choosing. Set this
        // false for date+time fields: the value still updates live, and the
        // panel stays open until the user clicks away.
        closeOnSelect: { type: Boolean, default: true },
        weekPicker: { type: Boolean, default: false },
        monthPicker: { type: Boolean, default: false },
        yearPicker: { type: Boolean, default: false },
        minDate: { type: Date, default: null },
        maxDate: { type: Date, default: null },
        disabledDates: { default: undefined },
        multiDates: { type: Boolean, default: false },
        textInput: { type: Boolean, default: true },
        margin: { type: String, default: '' },
    });

    // Inject dir from parent Card (if exists)
    const cardDir = inject('parentDir', '')
    const cardLang = inject('parentLang', '')
    const formContext = inject('formContext', null)

    // Use component's dir if provided, otherwise use card's dir
    const computedDir = computed(() => props.dir || cardDir)
    const computedLang = computed(() => props.lang || cardLang)

    // The one source of truth for whether this field carries a time.
    // Precedence: an explicit enableTimePicker, then type, then OFF.
    //
    // Off is the default because a date field almost always backs a DATE
    // column, and a time nobody asked for is not a harmless extra: it is the
    // current clock time, smuggled into a value the user believes is a day.
    const showTimePicker = computed(() => {
        if (props.enableTimePicker !== undefined) return props.enableTimePicker
        return props.type === 'datetime' || props.type === 'datetime-local'
    })

    const YMD = /^\d{4}-\d{2}-\d{2}$/

    /**
     * Coerce whatever the model holds into a Date for the calendar.
     *
     * A bare 'YYYY-MM-DD' is a calendar day, not an instant, but `new Date(s)`
     * reads it as UTC midnight — which is the day before for anyone west of
     * Greenwich. Build it from its parts so it stays the day it says.
     */
    const toDate = (v) => {
        if (v instanceof Date) return isNaN(v.getTime()) ? null : v
        if (v === null || v === undefined || v === '') return null
        if (typeof v === 'string' && YMD.test(v)) {
            const [y, m, d] = v.split('-').map(Number)
            return new Date(y, m - 1, d)
        }
        const d = new Date(v)
        return isNaN(d.getTime()) ? null : d
    }

    /** Local Y-m-d. Never toISOString(), which reports the UTC day. */
    const toYmd = (v) => {
        const d = toDate(v)
        if (!d) return null
        const pad = (n) => String(n).padStart(2, '0')
        return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
    }

    /**
     * What leaves the component.
     *
     * A date-only field emits 'YYYY-MM-DD', not a Date, because a Date goes
     * over the wire as a UTC instant: JSON.stringify turns local midnight in
     * UTC+5 into "…T19:00:00.000Z", which a MySQL DATE column rejects
     * (SQLSTATE 22007) and which, if it were accepted, would be the wrong day.
     * A field that does carry a time still emits the Date, unchanged.
     */
    const toModel = (v) => (showTimePicker.value ? v : toYmd(v))

    // Filter props to only pass Base-compatible props to Base component
    const baseProps = computed(() => {
        const basePropsKeys = ['modelValue', 'label', 'dir', 'placeholder', 'prepend', 'append', 'disabled', 'readonly', 'required', 'clearable', 'errorMessages', 'rounded', 'size', 'border', 'textColor', 'bg', 'width', 'hint', 'lang', 'rules', 'error', 'errorMessage', 'messages', 'hideDetails', 'id', 'height', 'margin', 'hover', 'focus', 'bgColorVariant', 'borderColorVariant', 'textColorVariant', 'labelTextSize', 'iconType', 'labelTextColor']
        const result = {}
        basePropsKeys.forEach(key => {
            if (key in props) result[key] = props[key]
        })
        return result
    })

    const isOpen = ref(false)
    const internalDate = ref(props.modelValue)
    const displayValue = ref('')
    const inputRef = ref(null)
    const containerRef = ref(null)
    const panelRef = ref(null)
    const isTyping = ref(false)
    const isFocused = ref(false)

    // Position the teleported calendar below the input.
    // Recomputed on every open — `getBoundingClientRect()` isn't reactive, so a
    // computed would cache the first position and go stale after any scroll.
    const panelStyle = ref({ position: 'fixed', zIndex: 9999 })

    // The calendar is teleported to <body>: carry the field's direction, language and font with it
    const { sync: syncDir, isRtl: panelRtl, teleportAttrs } = useTeleportDir(containerRef, () => ({ dir: computedDir.value, lang: computedLang.value }))

    const updatePanelPosition = () => {
        if (!containerRef.value) return
        syncDir()
        const rect = containerRef.value.getBoundingClientRect()
        // `fixed` is viewport-relative — never add scrollX/scrollY here.
        // In RTL the calendar lines up with the field's right edge instead of its left.
        panelStyle.value = {
            position: 'fixed',
            top: `${rect.bottom + 4}px`,
            ...(panelRtl.value
                ? { right: `${document.documentElement.clientWidth - rect.right}px` }
                : { left: `${rect.left}px` }),
            zIndex: 9999,
        }
    }

    const open = () => {
        if (isOpen.value) return
        updatePanelPosition()
        isOpen.value = true
        emit('open')
    }

    // Date formatter function
    const formatDate = (date, format) => {
        if (!date) return ''

        const d = toDate(date)
        if (!d) return ''
        
        const year = d.getFullYear()
        const month = String(d.getMonth() + 1).padStart(2, '0')
        const day = String(d.getDate()).padStart(2, '0')
        const hours = String(d.getHours()).padStart(2, '0')
        const minutes = String(d.getMinutes()).padStart(2, '0')
        const seconds = String(d.getSeconds()).padStart(2, '0')
        
        let formatted = format
            .replace('yyyy', year)
            .replace('MM', month)
            .replace('dd', day)
        
        // Add the time only for a field that actually carries one
        if (showTimePicker.value) {
            formatted += ` ${hours}:${minutes}`
        }
        
        return formatted
    }

    // Parse date from string based on format
    const parseDate = (dateString, format) => {
        if (!dateString) return null
        
        const parts = dateString.split(' ')
        const datePart = parts[0]
        const timePart = parts[1]
        
        let date = null
        
        // Parse based on separator in format
        const separator = format.includes('/') ? '/' : format.includes('-') ? '-' : '/'
        const dateParts = datePart.split(separator)
        
        if (format.startsWith('dd')) {
            // dd-MM-yyyy or dd/MM/yyyy
            if (dateParts.length >= 3) {
                date = new Date(dateParts[2], dateParts[1] - 1, dateParts[0])
            }
        } else if (format.startsWith('MM')) {
            // MM/dd/yyyy
            if (dateParts.length >= 3) {
                date = new Date(dateParts[2], dateParts[0] - 1, dateParts[1])
            }
        } else if (format.startsWith('yyyy')) {
            // yyyy-MM-dd
            if (dateParts.length >= 3) {
                date = new Date(dateParts[0], dateParts[1] - 1, dateParts[2])
            }
        }
        
        // Parse time if present
        if (date && timePart && showTimePicker.value) {
            const timeParts = timePart.split(':')
            if (timeParts.length >= 2) {
                date.setHours(parseInt(timeParts[0], 10) || 0)
                date.setMinutes(parseInt(timeParts[1], 10) || 0)
                if (timeParts.length === 3) {
                    date.setSeconds(parseInt(timeParts[2], 10) || 0)
                }
            }
        }
        
        return date
    }
    // Format date for display
    const formattedDate = computed(() => {
    if (!props.modelValue) return ''

    if (props.range) {
        if (!Array.isArray(props.modelValue)) return ''
        const [start, end] = props.modelValue
        if (!start || !end) return ''
        return `${formatDate(start, props.format)} - ${formatDate(end, props.format)}`
    }

    return formatDate(props.modelValue, props.format)
    })

    // Watch for external modelValue changes.
    // Normalised to Date(s) on the way in: the model may now hold a Y-m-d
    // string, and handing that straight to VueDatePicker would re-open the
    // UTC-midnight day shift that toDate exists to close.
    watch(() => props.modelValue, (val) => {
        internalDate.value = Array.isArray(val) ? val.map(toDate) : toDate(val)
        displayValue.value = formattedDate.value
    }, { immediate: true })

    watch(internalDate, (newVal) => {
        if (newVal && toDate(newVal) && !isTyping.value) {  // Only update if not typing
            nextTick(() => {
                displayValue.value = formatDate(newVal, props.format)
            })
        }
    })

    const handleUpdate = (val) => {
        // This handles Base component updates (not used for DatePicker)
    }
    const handleInput = (e) => {
        emit('update:modelValue', e.target.value)
    }

    const handleInputChange = (e) => {
        isTyping.value = true  // Set typing flag
        displayValue.value = e.target.value
        
        // Only parse and update calendar when we have a complete date
        const separator = props.format.includes('/') ? '/' : props.format.includes('-') ? '-' : '/'
        const parts = displayValue.value.split(' ')[0].split(separator)
        
        // Wait for complete date with full year (4 digits)
        if (parts.length === 3 && parts.every(part => part.length > 0)) {
            // Find which part is the year based on format
            let yearPart
            if (props.format.startsWith('dd')) {
                yearPart = parts[2] // dd/MM/yyyy
            } else if (props.format.startsWith('MM')) {
                yearPart = parts[2] // MM/dd/yyyy
            } else if (props.format.startsWith('yyyy')) {
                yearPart = parts[0] // yyyy-MM-dd
            }
            
            // Only update if year has 4 digits
            if (yearPart && yearPart.length === 4) {
                const parsedDate = parseDate(displayValue.value, props.format)
                if (parsedDate && !isNaN(parsedDate.getTime())) {
                    // Create new Date to force reactivity
                    internalDate.value = new Date(parsedDate.getTime())
                }
            }
        }
    }

    const handleFocus = () => {
        isFocused.value = true
        // Open picker when focusing on input
        open()
    }

    const handleInputBlur = () => {
        isFocused.value = false
        const wasTyping = isTyping.value
        isTyping.value = false  // Reset typing flag on blur

        // Clicking the calendar's month/year arrows focuses those buttons, which
        // blurs this input. Re-committing the text here would reassign
        // internalDate and snap the calendar back to the model's month, so only
        // parse text the user actually typed.
        if (!wasTyping) {
            displayValue.value = formattedDate.value
            return
        }

        if (!displayValue.value) {
            clearSelection()
            return
        }

        const parsedDate = parseDate(displayValue.value, props.format)
        if (parsedDate && !isNaN(parsedDate.getTime())) {
            // JavaScript Date auto-corrects invalid dates (e.g., month 13 becomes month 1 of next year)
            // Update displayValue to show the corrected date
            displayValue.value = formatDate(parsedDate, props.format)
            emit('update:modelValue', toModel(parsedDate))
            emit('change', toModel(parsedDate))
            internalDate.value = parsedDate
        } else {
            // Invalid date, reset to previous value
            displayValue.value = formattedDate.value
        }
    }

const handleDateSelect = (date) => {
  internalDate.value = date

  // Mapped per element for a range, so both ends get the same treatment.
  const out = props.range && Array.isArray(date) ? date.map(toModel) : toModel(date)
  emit('update:modelValue', out)
  emit('change', out)

  if (props.range) {
    if (Array.isArray(date) && date[0] && date[1]) {
      displayValue.value =
        `${formatDate(date[0], props.format)} - ${formatDate(date[1], props.format)}`
      if (props.closeOnSelect) close()
    }
  } else {
    displayValue.value = formatDate(date, props.format)
    if (props.closeOnSelect) close()
  }
}

    const toggleOpen = () => {
        if (props.disabled) return
        if (isOpen.value) close()
        else open()
    }

    const close = () => {
        if (!isOpen.value) return
        isOpen.value = false
        emit('close')
    }

    // The calendar is teleported to <body>, so every click inside it counts as a
    // click "outside" this container. Without this guard the month/year arrows
    // close the picker, making it impossible to navigate off the current month.
    const isInsidePanel = (event) => {
        const panel = panelRef.value
        if (!panel || !event) return false
        if (typeof event.composedPath === 'function') return event.composedPath().includes(panel)
        return event.target instanceof Node && panel.contains(event.target)
    }

    const handleClickOutside = (event) => {
        if (isInsidePanel(event)) return
        close()
    }

    const clearSelection = () => {
        internalDate.value = null
        displayValue.value = ''
        isTyping.value = false
        emit('update:modelValue', null)
        emit('change', null)
        emit('clear')
    }

    // Expose methods
    defineExpose({
        close,
        open,
        clear: clearSelection,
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
</style>

<style>
/* Map vue-datepicker CSS vars to prodevui theme */
.dp__theme_light,
.dp__theme_dark {
  --dp-primary-color:              var(--primary);
  --dp-primary-text-color:         #ffffff;
  --dp-primary-disabled-color:     color-mix(in srgb, var(--primary) 40%, transparent);
  --dp-hover-color:                var(--hover-bg);
  --dp-hover-text-color:           var(--text-color);
  --dp-hover-icon-color:           var(--primary);
  --dp-background-color:           var(--bg-color);
  --dp-text-color:                 var(--text-color);
  --dp-border-color:               var(--border-color);
  --dp-border-color-hover:         var(--primary);
  --dp-border-color-focus:         var(--primary);
  --dp-menu-border-color:          var(--border-color);
  --dp-icon-color:                 var(--text-secondary);
  --dp-disabled-color:             var(--color-3);
  --dp-disabled-color-text:        var(--text-secondary);
  --dp-secondary-color:            var(--color-3);
  --dp-range-between-dates-background-color: color-mix(in srgb, var(--primary) 12%, transparent);
  --dp-range-between-dates-text-color:       var(--text-color);
  --dp-range-between-border-color:           color-mix(in srgb, var(--primary) 12%, transparent);
  --dp-highlight-color:            color-mix(in srgb, var(--primary) 12%, transparent);
  --dp-scroll-bar-color:           var(--primary);
  --dp-scroll-bar-background:      var(--color-3);
  --dp-font-family:                inherit;
  --dp-border-radius:              0.5rem;
}
</style>

<style>
/* The calendar is kept LTR (see template). vue-datepicker rotates its nav arrows under
   any [dir=rtl] ancestor, which would point them the wrong way inside our LTR wrapper. */
[dir='ltr'].ui-dp-ltr .dp__inner_nav { transform: none; }
</style>
