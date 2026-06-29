<script setup lang="ts">
defineProps<{ eyebrow?: string; title: string; subtitle?: string }>()
</script>
<template>
  <div class="mx-auto mb-10 max-w-3xl text-center">
    <p v-if="eyebrow" class="mb-3 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">{{ eyebrow }}</p>
    <h1 class="text-3xl font-bold tracking-tight text-white md:text-5xl"><span class="nixo-gradient-text">{{ title }}</span></h1>
    <p v-if="subtitle" class="mt-5 text-base leading-8 text-slate-300 md:text-lg">{{ subtitle }}</p>
  </div>
</template>
