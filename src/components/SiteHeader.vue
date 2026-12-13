<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue'
import AppIcon from './AppIcon.vue'
import BrandMark from './BrandMark.vue'
import { useGithubStats, type RepoName } from '../composables/useGithub'
import { useTheme } from '../composables/useTheme'

const navItems = [
  { id: 'products', label: '产品', en: 'PRODUCTS' },
  { id: 'opensource', label: '开源', en: 'SOURCE' },
  { id: 'philosophy', label: '理念', en: 'WHY' },
  { id: 'about', label: '关于', en: 'ABOUT' },
]

const { isDark, toggleTheme } = useTheme()
const { stats } = useGithubStats()

const totalStars = computed(() =>
  (Object.keys(stats) as RepoName[]).reduce((sum, key) => sum + stats[key].stars, 0),
)

const scrolled = ref(false)
const menuOpen = ref(false)
const active = ref('')
let spy: IntersectionObserver | null = null

function onScroll() {
  scrolled.value = window.scrollY > 8
  if (window.scrollY < 320) active.value = ''
}

function goTo(id: string) {
  const wasOpen = menuOpen.value
  menuOpen.value = false
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.setTimeout(
    () => {
      const el = document.getElementById(id)
      if (!el) return
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
      history.replaceState(null, '', `#${id}`)
    },
    wasOpen ? 40 : 0,
  )
}

watch(menuOpen, (open) => {
  document.body.style.overflow = open ? 'hidden' : ''
})

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()

  spy = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) active.value = entry.target.id
      }
    },
    { rootMargin: '-45% 0px -50% 0px', threshold: 0 },
  )

  for (const item of navItems) {
    const el = document.getElementById(item.id)
    if (el) spy.observe(el)
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  spy?.disconnect()
  document.body.style.overflow = ''
})
</script>

<template>
  <header class="site-header" :class="{ 'is-scrolled': scrolled }">
    <div class="wrap header-inner">
      <a class="brand" href="#top" aria-label="极简软件 Minims 首页">
        <BrandMark :size="30" />
        <span class="brand-copy">
          <span class="brand-cn">极简软件</span>
          <span class="brand-en">MINIMS.CN</span>
        </span>
      </a>

      <nav class="nav" aria-label="站点导航">
        <a
          v-for="item in navItems"
          :key="item.id"
          :href="`#${item.id}`"
          :class="{ 'is-active': active === item.id }"
          @click.prevent="goTo(item.id)"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="header-actions">
        <a
          class="gh-link"
          href="https://github.com/cosolar"
          target="_blank"
          rel="noopener noreferrer"
        >
          <AppIcon name="github" :size="15" />
          <span class="gh-label">GitHub</span>
          <span class="gh-stars" :title="`五个仓库共 ${totalStars} 个 Star`">
            <AppIcon name="star" :size="11" />
            {{ totalStars }}
          </span>
        </a>

        <button
          class="theme-toggle"
          type="button"
          role="switch"
          :aria-checked="isDark"
          :aria-label="isDark ? '切换到浅色模式' : '切换到深色模式'"
          :title="isDark ? '切换到浅色模式' : '切换到深色模式'"
          @click="toggleTheme"
        >
          <span class="theme-thumb" aria-hidden="true"></span>
          <span class="theme-opt theme-opt--sun" aria-hidden="true">
            <AppIcon name="sun" :size="14" />
          </span>
          <span class="theme-opt theme-opt--moon" aria-hidden="true">
            <AppIcon name="moon" :size="14" />
          </span>
        </button>

        <button
          class="icon-btn menu-btn"
          type="button"
          aria-label="打开菜单"
          :aria-expanded="menuOpen"
          @click="menuOpen = true"
        >
          <AppIcon name="menu" :size="19" />
        </button>
      </div>
    </div>
  </header>

  <Transition name="sheet">
    <div v-if="menuOpen" class="sheet" role="dialog" aria-modal="true" aria-label="站点菜单">
      <div class="wrap sheet-head">
        <a class="brand" href="#top" aria-label="返回首页" @click.prevent="goTo('top')">
          <BrandMark :size="28" />
          <span class="brand-copy">
            <span class="brand-cn">极简软件</span>
            <span class="brand-en">MINIMS.CN</span>
          </span>
        </a>
        <button class="icon-btn" type="button" aria-label="关闭菜单" @click="menuOpen = false">
          <AppIcon name="close" :size="19" />
        </button>
      </div>

      <nav class="wrap sheet-nav" aria-label="移动端导航">
        <a
          v-for="(item, index) in navItems"
          :key="item.id"
          :href="`#${item.id}`"
          @click.prevent="goTo(item.id)"
        >
          <span class="sheet-num">0{{ index + 1 }}</span>
          <span class="sheet-label">{{ item.label }}</span>
          <span class="sheet-en">{{ item.en }}</span>
        </a>
      </nav>

      <div class="wrap sheet-foot">
        <a
          class="btn btn--ghost btn--sm"
          href="https://github.com/cosolar"
          target="_blank"
          rel="noopener noreferrer"
        >
          <AppIcon name="github" :size="14" />
          github.com/cosolar
        </a>
        <button class="btn btn--ghost btn--sm" type="button" @click="toggleTheme">
          <AppIcon :name="isDark ? 'sun' : 'moon'" :size="14" />
          {{ isDark ? '浅色模式' : '深色模式' }}
        </button>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.site-header {
  position: sticky;
  top: 0;
  z-index: 60;
  border-bottom: 1px solid transparent;
  transition:
    background-color 0.3s var(--ease),
    border-color 0.3s var(--ease);
}

.site-header.is-scrolled {
  background: color-mix(in srgb, var(--paper) 84%, transparent);
  border-bottom-color: var(--line-soft);
  backdrop-filter: blur(16px) saturate(1.15);
  -webkit-backdrop-filter: blur(16px) saturate(1.15);
}

.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
  height: 70px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 11px;
}

.brand-copy {
  display: flex;
  flex-direction: column;
  line-height: 1.1;
  /* 让文字墨迹的光学中心与图标对齐，而不是盒模型中心 */
  transform: translateY(1.2px);
}

.brand-cn {
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.04em;
}

.brand-en {
  margin-top: 3px;
  font-family: var(--mono);
  font-size: 9px;
  letter-spacing: 0.2em;
  color: var(--muted);
}

.nav {
  display: flex;
  align-items: center;
  gap: 4px;
}

.nav a {
  position: relative;
  padding: 6px 13px;
  border-radius: 999px;
  font-size: 13px;
  color: var(--muted);
  transition:
    color 0.24s var(--ease),
    background-color 0.24s var(--ease);
}

.nav a:hover {
  color: var(--ink);
  background: var(--line-soft);
}

.nav a.is-active {
  color: var(--ink);
}

.nav a.is-active::after {
  content: '';
  position: absolute;
  left: 50%;
  bottom: 0;
  width: 4px;
  height: 4px;
  margin-left: -2px;
  border-radius: 50%;
  background: var(--accent);
}

.header-actions {
  display: flex;
  align-items: center;
  gap: 8px;
}

.gh-link {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 34px;
  padding: 0 11px;
  border: 1px solid var(--line);
  border-radius: 999px;
  font-size: 12.5px;
  color: var(--ink-2);
  transition:
    border-color 0.24s var(--ease),
    background-color 0.24s var(--ease);
}

.gh-link:hover {
  border-color: var(--line-strong);
  background: var(--surface);
}

.gh-stars {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding-left: 8px;
  border-left: 1px solid var(--line);
  font-family: var(--mono);
  font-size: 10.5px;
  color: var(--muted);
}

.gh-stars .icon {
  color: var(--accent);
}

.icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 34px;
  height: 34px;
  border: 1px solid transparent;
  border-radius: 999px;
  background: none;
  color: var(--ink-2);
  cursor: pointer;
  transition:
    background-color 0.24s var(--ease),
    border-color 0.24s var(--ease),
    color 0.24s var(--ease);
}

.icon-btn:hover {
  border-color: var(--line);
  background: var(--surface);
  color: var(--ink);
}

.menu-btn {
  display: none;
}

/* 明暗切换：双态滑轨，滑块停在当前模式那一侧 */
.theme-toggle {
  position: relative;
  display: inline-flex;
  flex: none;
  align-items: center;
  justify-content: space-between;
  width: 66px;
  height: 34px;
  padding: 0 9px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: color-mix(in srgb, var(--surface) 62%, transparent);
  cursor: pointer;
  transition:
    border-color 0.24s var(--ease),
    background-color 0.24s var(--ease);
}

.theme-toggle:hover {
  border-color: var(--line-strong);
  background: var(--surface);
}

.theme-thumb {
  position: absolute;
  top: 3px;
  left: 3px;
  width: 26px;
  height: 26px;
  border: 1px solid var(--line);
  border-radius: 50%;
  background: var(--paper);
  box-shadow: 0 1px 2px rgba(18, 22, 15, 0.07);
  transition:
    transform 0.42s var(--ease-out),
    background-color 0.3s var(--ease);
}

.theme-toggle[aria-checked='true'] .theme-thumb {
  transform: translateX(32px);
}

.theme-opt {
  position: relative;
  z-index: 1;
  display: flex;
  color: var(--muted-2);
  transition: color 0.3s var(--ease);
}

.theme-toggle[aria-checked='false'] .theme-opt--sun,
.theme-toggle[aria-checked='true'] .theme-opt--moon {
  color: var(--accent);
}

@media (max-width: 400px) {
  .theme-toggle {
    width: 60px;
    padding: 0 8px;
  }

  .theme-toggle[aria-checked='true'] .theme-thumb {
    transform: translateX(26px);
  }
}

/* 移动端抽屉 */
.sheet {
  position: fixed;
  inset: 0;
  z-index: 90;
  display: flex;
  flex-direction: column;
  background: var(--paper);
  overflow-y: auto;
}

.sheet-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 70px;
  border-bottom: 1px solid var(--line-soft);
}

.sheet-nav {
  display: flex;
  flex: 1;
  flex-direction: column;
  padding-top: 18px;
}

.sheet-nav a {
  display: grid;
  grid-template-columns: 34px 1fr auto;
  align-items: baseline;
  gap: 12px;
  padding: 20px 0;
  border-bottom: 1px solid var(--line-soft);
}

.sheet-num {
  font-family: var(--mono);
  font-size: 10.5px;
  color: var(--accent);
}

.sheet-label {
  font-family: var(--serif);
  font-size: 26px;
  font-weight: 600;
}

.sheet-en {
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: 0.16em;
  color: var(--muted);
}

.sheet-foot {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  padding: 24px var(--gutter) 40px;
}

.sheet-enter-active,
.sheet-leave-active {
  transition:
    opacity 0.28s var(--ease),
    transform 0.32s var(--ease-out);
}

.sheet-enter-from,
.sheet-leave-to {
  opacity: 0;
  transform: translateY(-12px);
}

@media (max-width: 900px) {
  .nav,
  .gh-label {
    display: none;
  }

  .menu-btn {
    display: inline-flex;
  }
}

@media (max-width: 520px) {
  .gh-stars {
    border-left: 0;
    padding-left: 0;
  }
}
</style>
