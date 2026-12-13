<script setup lang="ts">
const items = [
  'MINIDOCS / 极简智库',
  'MINIDESK / 极简工作台',
  'MININOTE / 极简笔记',
  'MINIWHO / 极简简历',
  'MINISPEED / 极简快传',
  'OPEN SOURCE',
  'SELF-HOSTED',
  'NO TELEMETRY',
  'SQLITE BY DEFAULT',
]
</script>

<template>
  <div class="ticker" aria-label="产品与工程关键词">
    <div class="ticker-track">
      <div v-for="round in 2" :key="round" class="ticker-group" :aria-hidden="round === 2">
        <span v-for="item in items" :key="`${round}-${item}`" class="ticker-item">
          {{ item }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.ticker {
  overflow: hidden;
  border-block: 1px solid var(--line);
  background: color-mix(in srgb, var(--paper-2) 55%, transparent);
}

.ticker-track {
  display: flex;
  width: max-content;
  animation: marquee 52s linear infinite;
}

.ticker:hover .ticker-track {
  animation-play-state: paused;
}

.ticker-group {
  display: flex;
  align-items: center;
}

.ticker-item {
  display: inline-flex;
  align-items: center;
  gap: 26px;
  padding: 13px 0 13px 26px;
  font-family: var(--mono);
  font-size: 10.5px;
  letter-spacing: 0.16em;
  color: var(--muted);
  white-space: nowrap;
}

.ticker-item::after {
  content: '';
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: var(--accent);
  opacity: 0.7;
}

@keyframes marquee {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

@media (prefers-reduced-motion: reduce) {
  .ticker-track {
    animation: none;
  }
}
</style>
