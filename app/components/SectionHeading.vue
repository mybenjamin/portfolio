<script setup lang="ts">
defineProps<{ eyebrow?: string, title: string, intro?: string, as?: 'h1' | 'h2' }>()
</script>

<template>
  <div class="max-w-2xl">
    <p
      v-if="eyebrow"
      class="eyebrow mb-3"
    >
      {{ eyebrow }}
    </p>
    <component
      :is="as ?? 'h2'"
      class="font-display font-semibold text-balance text-highlighted"
      :class="as === 'h1' ? 'text-5xl sm:text-6xl' : 'text-3xl sm:text-4xl'"
    >
      {{ title }}
    </component>
    <span class="rule mt-5" />
    <p
      v-if="intro"
      class="mt-5 text-lg text-pretty text-muted"
    >
      {{ intro }}
    </p>
  </div>
</template>
