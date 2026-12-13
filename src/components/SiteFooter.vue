<script setup lang="ts">
import { products } from '../data/products'
import AppIcon from './AppIcon.vue'

const siteLinks = [
  { label: '产品矩阵', href: '#products' },
  { label: '开源说明', href: '#opensource' },
  { label: '为什么极简', href: '#philosophy' },
  { label: '关于 Minims', href: '#about' },
]
</script>

<template>
  <footer class="site-footer">
    <div class="wrap">
      <div class="footer-top">
        <div class="brand-col">
          <p class="word">minims<span>.</span></p>
          <p class="tag">把复杂留给自己，<br />把简单留给你。</p>
          <a
            class="gh"
            href="https://github.com/cosolar"
            target="_blank"
            rel="noopener noreferrer"
          >
            <AppIcon name="github" :size="14" />
            github.com/cosolar
            <AppIcon name="arrow" :size="12" />
          </a>
        </div>

        <nav class="col" aria-label="产品">
          <h2>产品</h2>
          <a
            v-for="item in products"
            :key="item.id"
            :href="item.siteUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ item.cn }}
          </a>
        </nav>

        <nav class="col" aria-label="源码">
          <h2>源码</h2>
          <a
            v-for="item in products"
            :key="item.id"
            :href="item.repoUrl"
            :title="item.repoUrl"
            target="_blank"
            rel="noopener noreferrer"
          >
            {{ item.name }}
          </a>
        </nav>

        <nav class="col" aria-label="站点">
          <h2>站点</h2>
          <a v-for="link in siteLinks" :key="link.href" :href="link.href">{{ link.label }}</a>
        </nav>
      </div>

      <div class="footer-bottom">
        <span>© 2026 极简软件 Minims</span>
        <span class="meta">Vue 3 · Vite · 纯静态 · 无统计</span>
        <a class="top" href="#top">回到顶部 ↑</a>
      </div>
    </div>
  </footer>
</template>

<style scoped>
.site-footer {
  border-top: 1px solid var(--line);
  background: color-mix(in srgb, var(--paper-2) 45%, transparent);
}

.footer-top {
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) repeat(3, minmax(0, 0.8fr));
  gap: clamp(24px, 4vw, 56px);
  padding: clamp(44px, 5.4vw, 68px) 0 clamp(32px, 4vw, 48px);
}

.word {
  font-family: var(--mono);
  font-size: 24px;
  letter-spacing: -0.02em;
  color: var(--ink);
}

.word span {
  color: var(--accent);
}

.tag {
  margin-top: 10px;
  font-size: 13px;
  line-height: 1.9;
  color: var(--muted);
}

.gh {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-top: 18px;
  font-family: var(--mono);
  font-size: 11px;
  color: var(--ink-2);
  transition: color 0.24s var(--ease);
}

.gh:hover {
  color: var(--accent);
}

.col {
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.col h2 {
  margin-bottom: 4px;
  font-family: var(--mono);
  font-size: 9.5px;
  font-weight: 400;
  letter-spacing: 0.18em;
  color: var(--muted-2);
  text-transform: uppercase;
}

.col a {
  width: fit-content;
  font-size: 12.5px;
  color: var(--ink-2);
  transition: color 0.22s var(--ease);
}

.col a:hover {
  color: var(--accent);
}

.footer-bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 18px 0 26px;
  border-top: 1px solid var(--line-soft);
  font-family: var(--mono);
  font-size: 10.5px;
  letter-spacing: 0.04em;
  color: var(--muted);
}

.meta {
  color: var(--muted-2);
}

.top {
  transition: color 0.22s var(--ease);
}

.top:hover {
  color: var(--accent);
}

@media (max-width: 820px) {
  .footer-top {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 28px;
  }

  .brand-col {
    grid-column: 1 / -1;
  }
}
</style>
