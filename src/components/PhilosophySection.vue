<script setup lang="ts">
const principles = [
  {
    title: '一件事，做到底',
    text: '每款产品只回答一个明确的问题。不靠功能堆叠证明价值，也不为了留住你而制造依赖。',
  },
  {
    title: '数据属于你',
    text: '源码开放、可自托管，默认 SQLite，随时迁移。你的文档、日程和简历，不该成为平台的人质。',
  },
  {
    title: '安静地工作',
    text: '没有开屏广告、诱导弹窗和自动续费。好的工具应该退到事情背后，而不是站在你面前。',
  },
]
</script>

<template>
  <section id="philosophy" class="section philosophy" aria-labelledby="philosophy-title">
    <div class="wrap">
      <div class="grid">
        <div class="copy">
          <p class="eyebrow" v-reveal>
            <span class="eyebrow__num">03</span>
            为什么极简
          </p>
          <h2 id="philosophy-title" class="display" v-reveal="60">
            少，不是空。<br />是把多余的<br />东西<em>拿掉</em>。
          </h2>
          <p class="lead note-lead" v-reveal="120">
            软件越做越大，功能越叠越多，真正要做的事反而被埋起来。我们选择另一条路：先想清楚一件事，再用最少的部件把它做好。
          </p>
          <p class="note" v-reveal="160">
            极简不是简陋，是克制——把注意力还给内容，把选择权还给使用者，把复杂留在我们这一侧。
          </p>
        </div>

        <div class="principles">
          <article v-for="(item, index) in principles" :key="item.title" v-reveal="index * 70">
            <span class="principle-no">0{{ index + 1 }}</span>
            <div>
              <h3>{{ item.title }}</h3>
              <p>{{ item.text }}</p>
            </div>
          </article>
        </div>
      </div>

      <figure class="quote" v-reveal>
        <span class="quote-mark" aria-hidden="true">“</span>
        <blockquote>好的工具，应该让人<em>感觉不到</em>它的存在。</blockquote>
        <figcaption>MINIMS DESIGN NOTE / 001</figcaption>
      </figure>
    </div>
  </section>
</template>

<style scoped>
.grid {
  display: grid;
  grid-template-columns: minmax(0, 0.92fr) minmax(0, 1.08fr);
  gap: clamp(32px, 5vw, 80px);
  align-items: start;
}

.copy .display {
  margin-top: 18px;
}

.note-lead {
  margin-top: 24px;
}

.copy .note {
  margin-top: 16px;
  max-width: 30em;
}

.principles {
  border-top: 1px solid var(--line);
}

.principles article {
  display: grid;
  grid-template-columns: 40px 1fr;
  gap: 14px;
  padding: 24px 0;
  border-bottom: 1px solid var(--line);
}

.principle-no {
  font-family: var(--mono);
  font-size: 10.5px;
  line-height: 1.7;
  color: var(--accent);
}

.principles h3 {
  font-family: var(--serif);
  font-size: 19px;
  font-weight: 600;
  letter-spacing: 0.01em;
}

.principles p {
  margin-top: 8px;
  font-size: 13.5px;
  line-height: 1.95;
  color: var(--ink-2);
}

/* 反白引言带 */
.quote {
  position: relative;
  display: grid;
  gap: 18px;
  margin-top: clamp(44px, 5.4vw, 72px);
  padding: clamp(32px, 4.4vw, 56px) clamp(26px, 4vw, 56px);
  border-radius: var(--r-lg);
  background: var(--ink);
  color: var(--paper);
  overflow: hidden;
}

.quote::after {
  content: '';
  position: absolute;
  inset: 0;
  background-image: radial-gradient(color-mix(in srgb, var(--paper) 18%, transparent) 0.9px, transparent 0.9px);
  background-size: 22px 22px;
  opacity: 0.35;
  pointer-events: none;
}

.quote-mark {
  font-family: var(--serif);
  font-size: 56px;
  line-height: 0.6;
  color: var(--accent-bright);
}

.quote blockquote {
  position: relative;
  z-index: 1;
  max-width: 22em;
  font-family: var(--serif);
  font-size: clamp(22px, 3vw, 36px);
  font-weight: 500;
  line-height: 1.5;
  letter-spacing: 0.01em;
}

.quote blockquote em {
  font-style: normal;
  color: var(--accent-bright);
}

.quote figcaption {
  position: relative;
  z-index: 1;
  font-family: var(--mono);
  font-size: 9.5px;
  letter-spacing: 0.18em;
  color: color-mix(in srgb, var(--paper) 55%, transparent);
}

@media (max-width: 900px) {
  .grid {
    grid-template-columns: 1fr;
  }
}
</style>
