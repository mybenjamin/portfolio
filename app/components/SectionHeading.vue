<script setup lang="ts">
defineProps<{ eyebrow?: string, title: string, intro?: string, as?: 'h1' | 'h2', id?: string }>()
</script>

<template>
  <div class="max-w-xl">
    <p
      v-if="eyebrow"
      v-reveal
      class="eyebrow mb-4"
    >
      {{ eyebrow }}
    </p>
    <component
      :is="as ?? 'h2'"
      :id="id"
      v-reveal
      :class="as === 'h1' ? 'display-1' : 'display-2'"
    >
      {{ title }}
    </component>
    <p
      v-if="intro"
      v-reveal="0.05"
      class="mt-5 max-w-md text-pretty"
    >
      {{ intro }}
    </p>
  </div>
</template>
