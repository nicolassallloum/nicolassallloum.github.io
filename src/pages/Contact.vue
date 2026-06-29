<script setup lang="ts">
import SectionHeader from '@/components/SectionHeader.vue'
const checks = ['Web Application','Backend API','Database Design','Oracle Database','Blockchain Integration','Dashboard','Data Engineering','Data Analytics','DevOps Deployment','Automation & AI','Technical Documentation']
const contact = [
  'Email: contact@nicolassalloum.me',
  'Backup Email: hello@nicolassalloum.me',
  'Phone: +961 79170430',
  'Location: Lebanon',
  'LinkedIn: Add your LinkedIn URL',
  'GitHub: Add your GitHub URL',
  'Instagram: Add your Instagram URL',
  'TikTok: Add your TikTok URL'
]
</script>
<template>
  <SectionHeader eyebrow="Contact" title="Contact Me" subtitle="Let’s build something professional together" />
  <div class="grid gap-6 lg:grid-cols-[1fr_.8fr]">
    <form class="nixo-card p-7">
      <div class="grid gap-4 md:grid-cols-2">
        <input class="input" placeholder="Full Name" required>
        <input class="input" type="email" placeholder="Email Address" required>
        <input class="input md:col-span-2" placeholder="Subject" required>
        <select class="input md:col-span-2">
          <option>Project Type</option>
          <option>Web Application</option>
          <option>Backend API</option>
          <option>PostgreSQL Database Design</option>
          <option>Oracle Database Design</option>
          <option>Blockchain Integration</option>
          <option>Dashboard Development</option>
          <option>Data Engineering</option>
          <option>Data Analytics</option>
          <option>DevOps Deployment</option>
        </select>
        <textarea class="input md:col-span-2" rows="7" placeholder="Message" required></textarea>
      </div>
      <button type="submit" class="nixo-button-primary mt-6 w-full">Send Message</button>
      <p class="mt-3 text-sm text-slate-500">Static version: connect this form later to Node.js/Express, Formspree, or a serverless endpoint.</p>
    </form>
    <div class="space-y-6">
      <div class="nixo-card p-7">
        <h2 class="text-2xl font-bold text-white">Contact Information</h2>
        <div class="mt-4 space-y-3 text-slate-300">
          <p v-for="item in contact" :key="item">{{ item }}</p>
        </div>
      </div>
      <div class="nixo-card p-7">
        <h2 class="text-2xl font-bold text-white">Services Inquiry</h2>
        <div class="mt-4 grid gap-3 sm:grid-cols-2">
          <label v-for="c in checks" :key="c" class="flex items-center gap-2 rounded-xl bg-white/5 p-3 text-sm text-slate-200"><input type="checkbox" class="accent-cyan-300"> {{ c }}</label>
        </div>
      </div>
      <div class="nixo-card p-7"><h2 class="text-2xl font-black text-white">Building smart, secure, and scalable systems that make an impact.</h2></div>
    </div>
  </div>
</template>
