import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: () => import('../docs/pages/HomePage.vue'),
    meta: { layout: 'docs' },
  },
  {
    // Scratch page inside the dashboard layout (AppBar + NavBar)
    path: '/playground',
    name: 'Playground',
    component: () => import('../views/Home.vue'),
  },
  {
    path: '/docs',
    component: () => import('../docs/DocsLayout.vue'),
    meta: { layout: 'docs' },
    children: [
      { path: '', redirect: '/docs/introduction' },
      { path: 'introduction', name: 'docs-introduction', component: () => import('../docs/pages/Introduction.vue') },
      { path: 'installation', name: 'docs-installation', component: () => import('../docs/pages/Installation.vue') },
      { path: 'theming', name: 'docs-theming', component: () => import('../docs/pages/Theming.vue') },
      { path: 'rtl', name: 'docs-rtl', component: () => import('../docs/pages/Rtl.vue') },
      { path: 'components', redirect: '/docs/components/button' },
      { path: 'components/:slug', name: 'docs-component', component: () => import('../docs/pages/ComponentPage.vue') },
    ],
  },
  // Old URLs
  { path: '/demo', redirect: '/docs/components/button' },
  { path: '/components', redirect: '/docs/components/button' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, _from, saved) {
    if (saved) return saved
    if (to.hash) {
      // Examples load async, so give the target a moment to render
      return new Promise(resolve =>
        setTimeout(() => resolve({ el: to.hash, top: 80, behavior: 'smooth' }), 250),
      )
    }
    return { top: 0 }
  },
})

export default router
