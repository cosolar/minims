<script setup lang="ts">
import { products } from '../data/products'
import AppIcon from './AppIcon.vue'
import ProductRow from './ProductRow.vue'
</script>

<template>
  <section id="products" class="section products" aria-labelledby="products-title">
    <div class="wrap">
      <header class="head">
        <div>
          <p class="eyebrow" v-reveal>
            <span class="eyebrow__num">01</span>
            产品矩阵
          </p>
          <h2 id="products-title" class="display" v-reveal="60">
            五件小事，<br />一套<em>做法</em>。
          </h2>
        </div>
        <p class="lead head-lead" v-reveal="120">
          写下来的知识、排得开的日程、持续记录的想法、说得清楚的自己、递得出去的文件。它们各自独立，却共享同一套审美与工程底线：开源、可自托管、不打扰。
        </p>
      </header>

      <nav class="index" aria-label="产品索引">
        <a
          v-for="product in products"
          :key="product.id"
          :href="`#p-${product.id}`"
          class="index-item"
        >
          <span class="index-no">{{ product.no }}</span>
          <span class="index-cn">{{ product.cn }}</span>
          <span class="index-name">{{ product.name }}</span>
          <AppIcon name="arrow" :size="12" class="index-arrow" />
        </a>
      </nav>

      <div class="rows">
        <ProductRow
          v-for="(product, index) in products"
          :key="product.id"
          :product="product"
          :reverse="index % 2 === 1"
        />
      </div>
    </div>
  </section>
</template>

<style scoped>
.head {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.82fr);
  gap: clamp(24px, 4vw, 64px);
  align-items: end;
}

.head .display {
  margin-top: 18px;
}

.head-lead {
  padding-bottom: 6px;
}

.index {
  display: grid;
  grid-template-columns: repeat(5, minmax(0, 1fr));
  margin: clamp(32px, 4vw, 52px) 0 0;
  border-top: 1px solid var(--line);
  border-bottom: 1px solid var(--line);
}

.index-item {
  position: relative;
  display: flex;
  align-items: baseline;
  gap: 9px;
  padding: 15px 26px 15px 0;
  border-right: 1px solid var(--line);
  transition:
    background-color 0.28s var(--ease),
    color 0.28s var(--ease);
}

.index-item:last-child {
  border-right: 0;
}

.index-item:not(:first-child) {
  padding-left: 16px;
}

.index-item:hover {
  background: color-mix(in srgb, var(--surface) 75%, transparent);
}

.index-no {
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: 0.08em;
  color: var(--accent);
}

.index-name {
  overflow: hidden;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.02em;
  color: var(--muted);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.index-cn {
  font-size: 12.5px;
  color: var(--ink);
  white-space: nowrap;
}

.index-arrow {
  position: absolute;
  top: 50%;
  right: 10px;
  color: var(--muted-2);
  opacity: 0;
  transform: translateY(-50%);
  transition:
    opacity 0.28s var(--ease),
    transform 0.28s var(--ease);
}

.index-item:hover .index-arrow {
  opacity: 1;
  transform: translate(2px, -50%);
}

@media (max-width: 1080px) {
  .index-name {
    display: none;
  }
}

@media (max-width: 900px) {
  .head {
    grid-template-columns: 1fr;
    align-items: start;
  }

  .index {
    display: flex;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .index::-webkit-scrollbar {
    display: none;
  }

  .index-item {
    flex: none;
    padding: 13px 18px;
    border-right: 1px solid var(--line-soft);
    border-bottom: 0;
    white-space: nowrap;
  }

  .index-item:first-child {
    padding-left: 0;
  }

  .index-arrow {
    display: none;
  }
}

@media (max-width: 420px) {
  .index-name {
    font-size: 10px;
  }
}
</style>
