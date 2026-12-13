<script setup lang="ts">
import AppIcon from './AppIcon.vue'
import BrandMark from './BrandMark.vue'

const facts = [
  { k: '产品', v: '5 款' },
  { k: '仓库', v: '5 个' },
  { k: '起始', v: '2023' },
  { k: '统计脚本', v: '0 个' },
]
</script>

<template>
  <section id="about" class="section about" aria-labelledby="about-title">
    <div class="wrap grid">
      <div class="left">
        <p class="eyebrow" v-reveal>
          <span class="eyebrow__num">04</span>
          关于
        </p>
        <h2 id="about-title" class="about-title" v-reveal="60">
          把工具做小，<br />把<em>事情</em>做大。
        </h2>

        <div class="signature" v-reveal="160">
          <BrandMark :size="40" />
          <div>
            <strong>Cosolar</strong>
            <span>维护者 · github.com/cosolar</span>
          </div>
        </div>
      </div>

      <div class="right">
        <p class="about-lead" v-reveal="80">
          极简软件（Minims）是 Cosolar 维护的独立开源项目集合。名字里的 Mini
          不是简陋，而是克制：去掉不必要的功能、装饰和打扰，只留下真正要解决的问题。
        </p>
        <p class="about-text" v-reveal="120">
          我们更愿意把产品做慢一点、小一点、久一点。半年后再打开，它依然简单、依然好用——这是唯一想守住的标准。
        </p>

        <dl class="facts" v-reveal="150">
          <div v-for="item in facts" :key="item.k">
            <dt>{{ item.k }}</dt>
            <dd>{{ item.v }}</dd>
          </div>
        </dl>

        <div class="about-actions" v-reveal="180">
          <a
            class="btn btn--primary btn--sm"
            href="https://github.com/cosolar"
            target="_blank"
            rel="noopener noreferrer"
          >
            <AppIcon name="github" :size="14" />
            在 GitHub 上关注
          </a>
          <a class="btn btn--ghost btn--sm" href="#opensource">
            看开源说明
            <AppIcon name="arrow" :size="14" class="icon--arrow" />
          </a>
        </div>

        <p class="about-note" v-reveal="200">本站是纯静态页面，没有后端，也没有统计脚本。</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 0.92fr);
  gap: clamp(32px, 5vw, 72px);
  align-items: start;
}

.about-title {
  margin-top: 18px;
  font-family: var(--serif);
  font-size: clamp(30px, 3.9vw, 50px);
  font-weight: 600;
  line-height: 1.28;
  letter-spacing: 0.005em;
}

.about-title em {
  font-style: normal;
  color: var(--accent);
}

.signature {
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: clamp(28px, 3.4vw, 44px);
  padding-top: 22px;
  border-top: 1px solid var(--line);
}

.signature > div {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.signature strong {
  display: block;
  font-size: 14px;
  line-height: 1.25;
  letter-spacing: 0.02em;
}

.signature span {
  display: block;
  font-family: var(--mono);
  font-size: 10.5px;
  line-height: 1.25;
  color: var(--muted);
}

.about-lead {
  font-size: 15.5px;
  line-height: 2.05;
  color: var(--ink-2);
}

.about-text {
  margin-top: 16px;
  font-size: 14px;
  line-height: 2;
  color: var(--ink-2);
}

.facts {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1px;
  margin-top: 28px;
  border: 1px solid var(--line);
  border-radius: var(--r-sm);
  background: var(--line-soft);
  overflow: hidden;
}

.facts div {
  padding: 14px 14px 15px;
  background: color-mix(in srgb, var(--surface) 82%, transparent);
}

.facts dt {
  font-size: 11px;
  color: var(--muted);
}

.facts dd {
  margin: 4px 0 0;
  font-family: var(--mono);
  font-size: 15px;
  color: var(--ink);
}

.about-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 26px;
}

.about-note {
  margin-top: 18px;
  font-size: 11.5px;
  color: var(--muted-2);
}

@media (max-width: 900px) {
  .grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .facts {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
</style>
