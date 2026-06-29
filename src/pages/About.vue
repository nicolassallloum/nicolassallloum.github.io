<script setup lang="ts">
import SectionHeader from '@/components/SectionHeader.vue'
const info = [
  'Location: Lebanon',
  'Email: contact@nicolassalloum.me',
  'Phone: +961 79170430',
  'Availability: Freelance & Full-Time'
]
const socials = ['LinkedIn','GitHub','Email','Instagram','TikTok']
const values = ['Problem Solving','Reliability','Innovation','Continuous Learning','Business Understanding','Technical Execution']
</script>
<template>
  <SectionHeader eyebrow="About" title="About Me" subtitle="Full-stack systems, blockchain integration, PostgreSQL and Oracle databases, dashboards, automation, and data migration platforms." />
  <div class="grid gap-6 lg:grid-cols-3">
    <div class="nixo-card p-7 lg:col-span-2">
      <h2 class="text-2xl font-bold text-white">Nicolas Salloum</h2>
      <p class="mt-2 font-semibold text-cyan-200">Full-Stack Developer | Blockchain Integration Developer | Data Engineering & Automation Builder</p>
      <p class="mt-5 leading-8 text-slate-300">I build complete digital systems under the NixoTech brand: full-stack web applications, backend APIs, PostgreSQL and Oracle database solutions, blockchain integrations, dashboards, automation systems, data analytics workflows, and data migration platforms.</p>
      <p class="mt-4 leading-8 text-slate-300">My work combines business understanding with technical execution. I focus on practical systems that are clean, secure, scalable, documented, and ready for real professional use.</p>

      <h3 class="mt-8 text-xl font-bold text-white">My Journey</h3>
      <p class="mt-3 leading-8 text-slate-300">My background includes business operations, leadership, team management, customer service, and problem solving. I moved deeper into technology by turning real operational problems into structured databases, APIs, dashboards, data pipelines, and blockchain-backed systems.</p>

      <h3 class="mt-8 text-xl font-bold text-white">NixoTech Mission</h3>
      <p class="mt-3 leading-8 text-slate-300">NixoTech represents my professional technology identity: building smart, secure, scalable, and well-documented solutions for clients, employers, freelance work, and future business opportunities.</p>

      <h3 class="mt-8 text-xl font-bold text-white">Social Links</h3>
      <div class="mt-4 flex flex-wrap gap-3">
        <a v-for="s in socials" :key="s" href="#" class="rounded-full border border-cyan-300/20 bg-white/5 px-4 py-2 text-sm font-semibold text-cyan-100 hover:bg-cyan-300/10">{{ s }}</a>
      </div>
    </div>
    <div class="space-y-4">
      <div v-for="i in info" :key="i" class="nixo-card p-5 font-semibold text-white">{{ i }}</div>
    </div>
  </div>
  <div class="mt-10 grid gap-5 md:grid-cols-3">
    <div v-for="v in values" :key="v" class="nixo-card p-6">
      <h3 class="text-xl font-bold text-white">{{ v }}</h3>
      <p class="mt-2 text-slate-400">A core value behind every screen, API, database model, migration flow, and deployment.</p>
    </div>
  </div>
</template>
