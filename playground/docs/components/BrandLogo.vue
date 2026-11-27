<template>
  <!-- Wordmark: "Prodev" in Montserrat Bold (the Prodev typeface) followed by the Ui mark set at cap height -->
  <span v-if="variant === 'wordmark'" class="brand-logo" role="img" aria-label="ProdevUi">
    <span class="brand-logo__word" aria-hidden="true">Prodev</span>
    <svg class="brand-logo__ui" viewBox="19.6 16.75 60.8 66.5" aria-hidden="true">
      <defs>
        <linearGradient :id="gid" x1="0" y1="16.75" x2="0" y2="83.25" gradientUnits="userSpaceOnUse">
          <stop offset="0" class="brand-logo__stop-top" />
          <stop offset="1" class="brand-logo__stop-bottom" />
        </linearGradient>
      </defs>
      <path :d="U" :fill="`url(#${gid})`" />
      <path :d="STEM" :fill="`url(#${gid})`" />
      <path :d="DOT" class="brand-logo__dot" />
    </svg>
  </span>

  <!-- Mark only: the Ui monogram -->
  <svg v-else class="brand-mark" viewBox="0 0 100 100" role="img" aria-label="ProdevUi">
    <defs>
      <linearGradient :id="gid" x1="0" y1="16.75" x2="0" y2="83.25" gradientUnits="userSpaceOnUse">
        <stop offset="0" class="brand-logo__stop-top" />
        <stop offset="1" class="brand-logo__stop-bottom" />
      </linearGradient>
    </defs>
    <path :d="U" :fill="`url(#${gid})`" />
    <path :d="STEM" :fill="`url(#${gid})`" />
    <path :d="DOT" class="brand-logo__dot" />
  </svg>
</template>

<script setup lang="ts">
withDefaults(defineProps<{ variant?: 'wordmark' | 'mark' }>(), { variant: 'wordmark' })

/*
 * The Ui mark, built from the Prodev mark's parts:
 *  - U    = the Prodev bowl (bar, round end, bar) turned to open upward
 *  - i    = the detached Prodev stem, with a square tittle in the library blue
 * Proportions follow the original: bowl bars 1.37x the stem width, and a
 * stem-to-bowl gap of 0.58x the stem width. Same files live in /public/brand.
 */
const U = 'M19.6 25.95H30.7V59.25A12.9 12.9 0 0 0 56.5 59.25V25.95H67.6V59.25A24 24 0 0 1 19.6 59.25Z'
const STEM = 'M72.3 29.55H80.4V83.25H72.3Z'
const DOT = 'M72.3 16.75H80.4V24.85H72.3Z'

const gid = `pdu-${Math.random().toString(36).slice(2, 8)}`
</script>

<style>
.brand-logo {
  --brand-ink: #0a0a0a;
  --brand-top: #050505;
  --brand-bottom: #4a4a4a;
  --brand-dot: #3b82f6;
  display: inline-flex;
  align-items: baseline;
  line-height: 1;
  white-space: nowrap;
}
.brand-mark {
  --brand-top: #050505;
  --brand-bottom: #4a4a4a;
  --brand-dot: #3b82f6;
}
:root.dark :is(.brand-logo, .brand-mark) {
  --brand-ink: #ffffff;
  --brand-top: #ffffff;
  --brand-bottom: #a3a3a3;
  --brand-dot: #60a5fa;
}
.brand-logo__word {
  font-family: 'Montserrat', 'Segoe UI', system-ui, sans-serif;
  font-weight: 700;
  letter-spacing: -0.02em;
  color: var(--brand-ink);
  /* Same top-to-bottom gradient as the mark, as in the Prodev logo */
  background: linear-gradient(var(--brand-top), var(--brand-bottom));
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
}
/* Montserrat cap height is 0.70em; the U is drawn at exactly that height,
   so the whole glyph box (U plus the tittle above it) is 0.70 × 66.5/57.3 em */
.brand-logo__ui {
  height: 0.8124em;
  width: 0.7428em;
  margin-inline-start: 0.07em;
  overflow: visible;
}
.brand-logo__stop-top { stop-color: var(--brand-top); }
.brand-logo__stop-bottom { stop-color: var(--brand-bottom); }
.brand-logo__dot { fill: var(--brand-dot); }
</style>
