<script setup lang="ts">
import { RouterLink } from 'vue-router'
import SectionHeader from '@/components/SectionHeader.vue'
import TechBadge from '@/components/TechBadge.vue'
import MockWindow from '@/components/MockWindow.vue'
import { projects } from '@/data/projects'
const tech = ['Laravel','Vue.js','Node.js','PostgreSQL','Docker','Hyperledger Fabric','Kafka','Python']
const stats = ['10+ Projects Completed','5+ Years Experience','15+ Technologies','100% Dedication']
const builds = ['Web Applications','Blockchain Solutions','Data Engineering','APIs','Dashboards','Automation & AI']
</script>
<template>
  <section class="grid items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
    <div>
      <p class="mb-4 text-sm font-semibold uppercase tracking-[0.35em] text-cyan-300">NixoTech Portfolio</p>
      <h1 class="text-4xl font-black leading-tight text-white md:text-7xl">Hi, I’m <span class="nixo-gradient-text">Nicolas Salloum</span></h1>
      <p class="mt-5 text-xl font-semibold text-cyan-100">Full-Stack Developer | Blockchain Integration Developer | Data Engineering & Automation Builder</p>
      <p class="mt-5 max-w-2xl text-lg leading-8 text-slate-300">I build smart, secure, and scalable digital systems from full-stack web applications to blockchain platforms, data pipelines, and AI-driven solutions.</p>
      <div class="mt-7 flex flex-wrap gap-3"><RouterLink to="/projects" class="nixo-button-primary">View My Work</RouterLink><RouterLink to="/contact" class="nixo-button-secondary">Contact Me</RouterLink><a href="/assets/Nicolas-Salloum-CV.pdf" class="nixo-button-secondary">Download CV</a></div>
      <div class="mt-7 flex flex-wrap gap-2"><TechBadge v-for="t in tech" :key="t" :label="t" /></div>
    </div>
    <div class="relative"><div class="absolute -inset-4 rounded-[2rem] bg-cyan-300/10 blur-3xl"></div><div class="nixo-card relative p-5"><div class="mb-5 flex items-center gap-4"><div class="grid h-24 w-24 place-items-center rounded-3xl border border-cyan-300/30 bg-gradient-to-br from-cyan-300/20 to-purple-300/20 text-3xl font-black text-white">NS</div><div><p class="font-bold text-white">Professional Portrait Placeholder</p><p class="text-sm text-slate-400">Senior developer profile image</p></div></div><MockWindow title="Premium developer dashboard" /></div></div>
  </section>
  <section class="mt-16 grid gap-4 md:grid-cols-4"><div v-for="s in stats" :key="s" class="nixo-card p-5 text-center text-lg font-bold text-white">{{ s }}</div></section>
  <section class="mt-20"><SectionHeader eyebrow="Capabilities" title="What I Build" subtitle="Production-focused systems designed for business value, reliability, security, and future growth."/><div class="grid gap-5 md:grid-cols-3"><div v-for="b in builds" :key="b" class="nixo-card p-6"><h3 class="text-xl font-bold text-white">{{ b }}</h3><p class="mt-3 text-slate-400">Clean architecture, strong database design, elegant UI, and deployment-ready execution.</p></div></div></section>
  <section class="mt-20"><SectionHeader eyebrow="Featured" title="Projects Preview"/><div class="grid gap-5 md:grid-cols-2 lg:grid-cols-4"><div v-for="p in projects" :key="p.title" class="nixo-card p-5"><MockWindow :title="p.title"/><h3 class="mt-5 text-xl font-bold text-white">{{ p.title }}</h3><p class="mt-2 text-sm text-slate-400">{{ p.description }}</p><div class="mt-4 flex flex-wrap gap-2"><TechBadge v-for="t in p.tech" :key="t" :label="t" /></div></div></div></section>
  <section class="mt-20 nixo-card p-8 text-center"><h2 class="text-3xl font-black text-white">Let’s build something professional together.</h2><p class="mt-3 text-slate-300">Available for freelance, full-time roles, professional branding, and business opportunities.</p><RouterLink to="/contact" class="nixo-button-primary mt-6">Start a Project</RouterLink></section>
</template>
