<script setup lang="ts">
import SectionHeader from '@/components/SectionHeader.vue'
const timeline = [
  {
    years: '2025 - Present',
    role: 'Data Developer at VALOORES',
    details: 'Data development, Apache Spark, Cassandra, Azure Data Factory, Python, data pipelines, data integration, and enterprise data workflows.',
    tags: ['Apache Spark','Cassandra','Azure Data Factory','Python','Data Integration']
  },
  {
    years: '2024 - Present',
    role: 'Oracle Developer at VALOORES',
    details: 'Oracle SQL Developer, PL/SQL, JavaScript, enterprise database work, SQL logic, data models, and operational problem solving.',
    tags: ['Oracle SQL Developer','PL/SQL','JavaScript','SQL','Enterprise Databases']
  },
  {
    years: '2024 - 2026',
    role: 'Full-Stack / Backend Developer',
    details: 'Built production-style applications using Vue, Laravel, Node.js, REST APIs, PostgreSQL, Docker, dashboards, and clean documentation.',
    tags: ['Vue.js','Laravel','Node.js','PostgreSQL','Docker']
  },
  {
    years: '2025 - 2026',
    role: 'Blockchain Integration Developer',
    details: 'Designed blockchain-backed government service concepts using Hyperledger Fabric, CouchDB world state, transactions, wallets, audit logs, and API integrations.',
    tags: ['Hyperledger Fabric','CouchDB','Node.js','Audit Logs','Wallets']
  },
  {
    years: '2024 - 2026',
    role: 'Data Engineer & Automation Builder',
    details: 'Worked on metadata-driven migration platforms, ETL flows, staging/final table logic, Kafka/NiFi/Spark concepts, and data quality rules.',
    tags: ['Kafka','NiFi','Spark','ETL','Data Quality']
  }
]
const skills = ['Leadership','Operations','Team management','Customer service','Problem solving','System thinking','API development','Database design','Dashboard building','Blockchain integration','Deployment','Data analytics','Data governance','Technical documentation']
</script>
<template>
  <SectionHeader eyebrow="Experience" title="Technical & Business Experience" subtitle="A professional timeline combining VALOORES experience, database engineering, APIs, dashboards, blockchain integration, and business operations." />
  <div class="grid gap-8 lg:grid-cols-[1.1fr_.9fr]">
    <div class="nixo-card p-7">
      <h2 class="text-2xl font-bold text-white">Experience Timeline</h2>
      <div class="mt-6 space-y-6">
        <div v-for="(item, i) in timeline" :key="item.role" class="relative border-l border-cyan-300/30 pl-6">
          <span class="absolute -left-3 top-0 grid h-6 w-6 place-items-center rounded-full bg-cyan-300 text-xs font-black text-slate-950">{{ i + 1 }}</span>
          <p class="text-sm font-semibold text-cyan-200">{{ item.years }}</p>
          <h3 class="mt-1 text-xl font-bold text-white">{{ item.role }}</h3>
          <p class="mt-2 leading-7 text-slate-400">{{ item.details }}</p>
          <div class="mt-3 flex flex-wrap gap-2">
            <span v-for="t in item.tags" :key="t" class="rounded-full bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200">{{ t }}</span>
          </div>
        </div>
      </div>
    </div>
    <div class="nixo-card p-7">
      <h2 class="text-2xl font-bold text-white">Achievements & Skills Gained</h2>
      <p class="mt-3 text-slate-400">A mix of business execution, technical delivery, database thinking, and production system building.</p>
      <div class="mt-6 grid gap-3 sm:grid-cols-2">
        <div v-for="s in skills" :key="s" class="rounded-2xl border border-white/10 bg-white/5 p-4 font-semibold text-slate-100">{{ s }}</div>
      </div>
    </div>
  </div>
</template>
