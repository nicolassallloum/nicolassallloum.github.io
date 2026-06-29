<script setup lang="ts">defineProps<{ title?: string; variant?: 'dashboard' | 'diagram' | 'api' }>()</script>
<template>
  <div class="nixo-card overflow-hidden">
    <div class="flex items-center gap-2 border-b border-white/10 bg-slate-950/60 px-4 py-3">
      <span class="h-3 w-3 rounded-full bg-red-400"></span><span class="h-3 w-3 rounded-full bg-yellow-400"></span><span class="h-3 w-3 rounded-full bg-green-400"></span>
      <span class="ml-3 text-xs text-slate-400">{{ title || 'NixoTech UI Preview' }}</span>
    </div>
    <div class="space-y-4 p-5">
      <div class="grid grid-cols-3 gap-3"><div class="h-20 rounded-2xl bg-cyan-300/10"></div><div class="h-20 rounded-2xl bg-blue-300/10"></div><div class="h-20 rounded-2xl bg-purple-300/10"></div></div>
      <div class="grid grid-cols-5 gap-3"><div class="col-span-3 h-32 rounded-2xl border border-cyan-300/10 bg-slate-950/70"></div><div class="col-span-2 h-32 rounded-2xl border border-purple-300/10 bg-slate-950/70"></div></div>
      <div class="space-y-2"><div class="h-3 rounded bg-white/10"></div><div class="h-3 w-4/5 rounded bg-white/10"></div><div class="h-3 w-2/3 rounded bg-white/10"></div></div>
    </div>
  </div>
</template>
