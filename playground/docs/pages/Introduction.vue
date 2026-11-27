<template>
  <article>
    <header class="mb-10 space-y-3">
      <p class="doc-eyebrow">Getting started</p>
      <h1 class="doc-h1">Introduction</h1>
      <p class="doc-lead">
        prodevui is the Vue 3 component library behind Prodev apps. It gives you {{ count }} ready-made components
        for forms, feedback, navigation and data display, styled with Tailwind CSS and heroicons, with dark mode
        and right-to-left layouts built in.
      </p>
      <div class="flex flex-wrap gap-3 pt-3">
        <Button prepend-icon="arrow-down-tray" @click="$router.push('/docs/installation')">Install prodevui</Button>
        <Button variant="outlined" @click="$router.push('/docs/components/button')">Browse components</Button>
      </div>
    </header>

    <!-- A small composed preview made from the real components -->
    <div class="doc-example__frame mb-16">
      <div class="doc-example__preview grid gap-6 sm:grid-cols-2">
        <div class="space-y-4">
          <InputText id="intro-email" v-model="email" label="Work email" placeholder="you@prodev.mv" prepend-icon="envelope" />
          <Select id="intro-role" v-model="role" label="Role" :items="roles" />
        </div>
        <div class="flex flex-col justify-between gap-4">
          <div class="space-y-3">
            <Switch id="intro-notify" v-model="notify" label="Email me about new tasks" />
            <Checkbox id="intro-terms" v-model="terms" label="I accept the terms of use" />
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <Badge variant="success" dot>Active</Badge>
            <Badge variant="warning">Pending review</Badge>
            <Button size="sm" class="ml-auto" :disabled="!terms">Create account</Button>
          </div>
        </div>
      </div>
    </div>

    <section class="space-y-4">
      <h2 class="doc-h2">What's included</h2>
      <div class="doc-prose">
        <p>
          Every component is registered globally when you install the plugin, under its plain name
          (<code>&lt;Button&gt;</code>) and a prefixed alias (<code>&lt;UiButton&gt;</code>) for apps that already have
          a component with the same name.
        </p>
        <p>
          Fields share one validation API through the <code>rules</code> prop, colours come from CSS variables you
          control, and global defaults such as corner radius are set once with <code>defineUiConfig()</code>.
        </p>
      </div>
    </section>

    <section v-for="g in componentGroups" :key="g.title" class="mt-12 space-y-4">
      <h2 class="doc-h2">{{ g.title }}</h2>
      <div class="grid gap-3 sm:grid-cols-2">
        <RouterLink v-for="c in g.items" :key="c.slug" :to="`/docs/components/${c.slug}`" class="doc-card">
          <span class="font-medium">{{ c.name }}</span>
          <span class="mt-1 block text-sm leading-relaxed doc-muted">{{ c.description }}</span>
        </RouterLink>
      </div>
    </section>
  </article>
</template>

<script setup lang="ts">
import { ref } from 'vue'
import { allComponents, componentGroups } from '../registry'

const count = allComponents.length
const email = ref('aisha@prodev.mv')
const role = ref('Project manager')
const roles = ['Project manager', 'Developer', 'Designer', 'Finance']
const notify = ref(true)
const terms = ref(false)
</script>
