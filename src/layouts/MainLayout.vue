<script setup lang="ts">
import { RouterLink, RouterView, useRoute } from 'vue-router'
import { Menu, X } from 'lucide-vue-next'
import { ref } from 'vue'
const route = useRoute()
const open = ref(false)
const links = [
  ['Home','/'], ['About','/about'], ['Experience','/experience'], ['Projects','/projects'], ['Applications','/applications'], ['Services','/services'], ['Skills','/skills'], ['Certificates','/certificates'], ['Blog','/blog'], ['Contact','/contact']
]
const footer = [['Home','/'], ['About Me','/about'], ['Experience','/experience'], ['Projects','/projects'], ['Services','/services'], ['Certificates','/certificates'], ['Blog','/blog'], ['Contact','/contact']]
</script>
<template>
  <div class="min-h-screen bg-nixo-radial">
    <header class="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-2xl">
      <nav class="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
        <RouterLink to="/" class="flex items-center gap-3"><span class="grid h-10 w-10 place-items-center rounded-2xl border border-cyan-300/30 bg-cyan-300/10 font-black text-cyan-200 shadow-glow">N</span><span class="text-xl font-black tracking-tight text-white">Nixo<span class="text-cyan-300">Tech</span></span></RouterLink>
        <div class="hidden items-center gap-1 lg:flex">
          <RouterLink v-for="l in links" :key="l[1]" :to="l[1]" class="rounded-full px-3 py-2 text-sm font-medium transition" :class="route.path===l[1] ? 'bg-cyan-300/15 text-cyan-200' : 'text-slate-300 hover:bg-white/5 hover:text-white'">{{ l[0] }}</RouterLink>
        </div>
        <button class="lg:hidden" @click="open=!open" aria-label="Toggle menu"><Menu v-if="!open"/><X v-else/></button>
      </nav>
      <div v-if="open" class="border-t border-white/10 px-5 pb-5 lg:hidden">
        <RouterLink v-for="l in links" :key="l[1]" :to="l[1]" @click="open=false" class="block rounded-xl px-4 py-3 text-slate-200 hover:bg-white/5">{{ l[0] }}</RouterLink>
      </div>
    </header>
    <main class="mx-auto max-w-7xl px-5 py-10 md:py-16"><RouterView /></main>
    <footer class="border-t border-white/10 bg-slate-950/70">
      <div class="mx-auto grid max-w-7xl gap-8 px-5 py-10 md:grid-cols-3">
        <div><div class="text-2xl font-black text-white">Nixo<span class="text-cyan-300">Tech</span></div><p class="mt-3 text-slate-400">Building smart, secure, and scalable systems that make an impact.</p></div>
        <div class="grid grid-cols-2 gap-2 text-sm"><RouterLink v-for="f in footer" :key="f[1]" :to="f[1]" class="text-slate-400 hover:text-cyan-200">{{ f[0] }}</RouterLink></div>
        <div class="text-sm text-slate-400"><p>LinkedIn · GitHub · Email · Instagram · TikTok</p><p class="mt-4">© {{ new Date().getFullYear() }} Nicolas Salloum. All rights reserved.</p></div>
      </div>
    </footer>
  </div>
</template>
