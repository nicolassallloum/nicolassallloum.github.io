import { createRouter, createWebHistory } from 'vue-router'
const routes = [
  { path: '/', component: () => import('@/pages/Home.vue') },
  { path: '/about', component: () => import('@/pages/About.vue') },
  { path: '/experience', component: () => import('@/pages/Experience.vue') },
  { path: '/projects', component: () => import('@/pages/Projects.vue') },
  { path: '/projects/government-blockchain-services-platform', component: () => import('@/pages/ProjectDetails.vue') },
  { path: '/applications', component: () => import('@/pages/Applications.vue') },
  { path: '/services', component: () => import('@/pages/Services.vue') },
  { path: '/skills', component: () => import('@/pages/Skills.vue') },
  { path: '/certificates', component: () => import('@/pages/Certificates.vue') },
  { path: '/architecture', component: () => import('@/pages/Architecture.vue') },
  { path: '/screenshots', component: () => import('@/pages/Screenshots.vue') },
  { path: '/case-studies', component: () => import('@/pages/CaseStudies.vue') },
  { path: '/database-engineering', component: () => import('@/pages/DatabaseEngineering.vue') },
  { path: '/api-documentation', component: () => import('@/pages/ApiDocumentation.vue') },
  { path: '/blog', component: () => import('@/pages/Blog.vue') },
  { path: '/contact', component: () => import('@/pages/Contact.vue') }
]
const router = createRouter({ history: createWebHistory(), routes, scrollBehavior: () => ({ top: 0 }) })
router.afterEach((to) => { document.title = to.path === '/' ? 'Nicolas Salloum | NixoTech Portfolio' : `${String(to.path).split('/').filter(Boolean).join(' · ')} | NixoTech` })
export default router
