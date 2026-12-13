<script setup lang="ts">
import type { Product } from '../data/products'
import AppIcon from './AppIcon.vue'

withDefaults(
  defineProps<{
    product: Product
    reverse?: boolean
  }>(),
  { reverse: false },
)
</script>

<template>
  <article :id="`p-${product.id}`" class="prow" :class="{ 'is-reverse': reverse }">
    <div class="prow-media" v-reveal>
      <a
        class="shot"
        :href="product.siteUrl"
        target="_blank"
        rel="noopener noreferrer"
        :aria-label="`打开 ${product.cn} 在线站点`"
      >
        <img
          :src="product.image"
          :alt="product.imageAlt"
          width="1600"
          height="900"
          loading="lazy"
          decoding="async"
        />
        <span class="shot-open">
          <AppIcon name="arrow" :size="13" />
          {{ product.domain }}
        </span>
      </a>

      <div class="shot-meta">
        <span class="mono">{{ product.domain }}</span>
        <span class="shot-note">{{ product.imageNote }}</span>
      </div>
    </div>

    <div class="prow-copy">
      <p class="prow-kicker" v-reveal>
        <span class="kicker-no">{{ product.no }}</span>
        <span class="kicker-line" aria-hidden="true"></span>
        <span>{{ product.kicker }}</span>
      </p>

      <h3 class="prow-title" v-reveal="50">
        {{ product.name }}
        <span>{{ product.cn }}</span>
      </h3>

      <p class="prow-tagline" v-reveal="80">{{ product.tagline }}</p>
      <p class="prow-desc" v-reveal="110">{{ product.description }}</p>

      <ul class="feat">
        <li v-for="(feature, index) in product.features" :key="feature.title" v-reveal="index * 60">
          <span class="feat-no">0{{ index + 1 }}</span>
          <div>
            <strong>{{ feature.title }}</strong>
            <p>{{ feature.text }}</p>
          </div>
        </li>
      </ul>

      <div class="prow-meta" v-reveal>
        <span class="chip chip--accent">{{ product.license }}</span>
        <span class="chip">{{ product.stack }}</span>
      </div>

      <div class="prow-actions" v-reveal>
        <a
          class="btn btn--primary btn--sm"
          :href="product.siteUrl"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ product.siteCta }}
          <AppIcon name="arrow" :size="14" class="icon--arrow" />
        </a>
        <a
          class="btn btn--ghost btn--sm"
          :href="product.repoUrl"
          target="_blank"
          rel="noopener noreferrer"
        >
          <AppIcon name="github" :size="14" />
          查看源码
        </a>
      </div>
    </div>
  </article>
</template>

<style scoped>
.prow {
  display: grid;
  grid-template-columns: minmax(0, 1.06fr) minmax(0, 0.94fr);
  gap: clamp(28px, 4.4vw, 64px);
  align-items: center;
  padding: clamp(44px, 5.6vw, 76px) 0;
  border-top: 1px solid var(--line);
  scroll-margin-top: 92px;
}

.prow:first-of-type {
  border-top: 0;
  padding-top: clamp(28px, 3vw, 40px);
}

.prow.is-reverse .prow-media {
  order: 2;
}

.prow-media {
  min-width: 0;
}

.shot {
  position: relative;
  display: block;
  border: 1px solid var(--line);
  border-radius: var(--r);
  background: var(--surface);
  box-shadow: var(--shadow-s);
  overflow: hidden;
  transition:
    transform 0.5s var(--ease-out),
    box-shadow 0.5s var(--ease-out),
    border-color 0.4s var(--ease);
}

.shot img {
  width: 100%;
  height: auto;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  object-position: 50% 30%;
  transition: transform 0.7s var(--ease-out);
}

.shot:hover {
  transform: translateY(-3px);
  border-color: var(--line-strong);
  box-shadow: var(--shadow-lift);
}

.shot:hover img {
  transform: scale(1.012);
}

.shot-open {
  position: absolute;
  top: 12px;
  right: 12px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 5px 10px;
  border-radius: 999px;
  background: color-mix(in srgb, var(--ink) 78%, transparent);
  color: var(--paper);
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.06em;
  opacity: 0;
  transform: translateY(-4px);
  transition:
    opacity 0.32s var(--ease),
    transform 0.32s var(--ease);
  backdrop-filter: blur(6px);
}

.shot:hover .shot-open,
.shot:focus-visible .shot-open {
  opacity: 1;
  transform: none;
}

.shot-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-top: 12px;
  padding: 0 2px;
}

.shot-meta .mono {
  color: var(--ink-2);
  text-transform: none;
  letter-spacing: 0.04em;
}

.shot-note {
  font-size: 11px;
  color: var(--muted);
}

.prow-copy {
  min-width: 0;
}

.prow-kicker {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.16em;
  color: var(--muted);
  text-transform: uppercase;
}

.kicker-no {
  color: var(--accent);
}

.kicker-line {
  width: 18px;
  height: 1px;
  background: var(--line-strong);
}

.prow-title {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: 12px;
  margin-top: 14px;
  font-family: var(--serif);
  font-size: clamp(24px, 2.5vw, 32px);
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: 0.005em;
}

.prow-title span {
  font-family: var(--sans);
  font-size: 14px;
  font-weight: 500;
  letter-spacing: 0.04em;
  color: var(--muted);
}

.prow-tagline {
  margin-top: 14px;
  font-family: var(--serif);
  font-size: clamp(16px, 1.5vw, 18px);
  line-height: 1.7;
  color: var(--accent);
}

.prow-desc {
  margin-top: 12px;
  font-size: 14px;
  line-height: 2;
  color: var(--ink-2);
}

.feat {
  margin-top: 24px;
  border-top: 1px solid var(--line-soft);
}

.feat li {
  display: grid;
  grid-template-columns: 26px 1fr;
  gap: 10px;
  padding: 13px 0;
  border-bottom: 1px solid var(--line-soft);
}

.feat-no {
  font-family: var(--mono);
  font-size: 10px;
  line-height: 1.9;
  color: var(--muted-2);
}

.feat strong {
  display: block;
  font-size: 13.5px;
  font-weight: 600;
  letter-spacing: 0.01em;
}

.feat p {
  margin-top: 2px;
  font-size: 12.5px;
  line-height: 1.85;
  color: var(--muted);
}

.prow-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 20px;
}

.prow-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 22px;
}

@media (max-width: 940px) {
  .prow {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .prow.is-reverse .prow-media {
    order: 0;
  }

  .prow-copy {
    order: 2;
  }
}
</style>
