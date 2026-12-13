<script setup lang="ts">
import { computed } from 'vue'
import AppIcon from './AppIcon.vue'
import { useGithubStats, type RepoName } from '../composables/useGithub'

const { stats } = useGithubStats()

const totalStars = computed(() =>
  (Object.keys(stats) as RepoName[]).reduce((sum, key) => sum + stats[key].stars, 0),
)

const lines = [
  { type: 'cmd', text: 'git clone https://github.com/cosolar/minispeed' },
  { type: 'dim', text: "Cloning into 'minispeed'... done." },
  { type: 'cmd', text: 'docker compose up -d' },
  { type: 'ok', text: '✔ minispeed  running  http://localhost:12306' },
  { type: 'dim', text: '# 数据写在 ./data，密钥在你手里' },
]
</script>

<template>
  <section id="top" class="hero" aria-labelledby="hero-title">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <p class="hero-tag" v-reveal>
          <span class="pulse" aria-hidden="true"></span>
          独立开源项目 · 5 款产品 · Cosolar 维护
        </p>

        <h1 id="hero-title" class="hero-title" v-reveal="60">
          把复杂留给自己，<br />
          把<span class="accent">简单</span>留给你。
        </h1>

        <p class="hero-lead" v-reveal="120">
          极简软件是一组开源、可自托管的效率工具：写知识、管日程、记想法、说清自己、递个文件。五件正经事，五个不打扰人的产品——没有广告，没有会员墙，也不把你的数据当成生意。
        </p>

        <div class="hero-actions" v-reveal="180">
          <a class="btn btn--primary" href="#products">
            浏览五款产品
            <AppIcon name="arrow" :size="15" class="icon--arrow" />
          </a>
          <a
            class="btn btn--ghost"
            href="https://github.com/cosolar"
            target="_blank"
            rel="noopener noreferrer"
          >
            <AppIcon name="github" :size="15" />
            GitHub 源码
          </a>
        </div>

        <dl class="hero-stats" v-reveal="240">
          <div>
            <dt>5</dt>
            <dd>开源产品</dd>
          </div>
          <div>
            <dt>100%</dt>
            <dd>可自托管</dd>
          </div>
          <div>
            <dt>0</dt>
            <dd>广告与付费墙</dd>
          </div>
        </dl>
      </div>

      <div class="hero-panel" v-reveal="140">
        <div class="console">
          <div class="console-bar" aria-hidden="true">
            <span class="dots"><i></i><i></i><i></i></span>
            <span class="console-path">~/minims</span>
            <span class="console-shell">zsh</span>
          </div>
          <div class="console-body">
            <p
              v-for="(line, index) in lines"
              :key="index"
              class="console-line"
              :class="`is-${line.type}`"
            >
              <span v-if="line.type === 'cmd'" class="prompt" aria-hidden="true">$</span>
              {{ line.text }}
            </p>
            <p class="console-line is-cmd">
              <span class="prompt" aria-hidden="true">$</span>
              <span class="caret" aria-hidden="true"></span>
            </p>
          </div>
        </div>

        <div class="panel-foot">
          <div class="star-card">
            <span class="star-card__num">
              <AppIcon name="star" :size="13" />
              {{ totalStars }}
            </span>
            <span class="star-card__text">个 Star · 5 个公开仓库<br />Docker 一条命令就能起</span>
          </div>
          <p class="panel-note">MIT · APACHE-2.0<br />GPL-3.0 · AGPL-3.0</p>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.hero {
  position: relative;
  padding: clamp(52px, 7vw, 96px) 0 clamp(56px, 6vw, 84px);
}

.hero-grid {
  display: grid;
  grid-template-columns: minmax(0, 1.04fr) minmax(0, 0.96fr);
  align-items: center;
  gap: clamp(36px, 5vw, 72px);
}

.hero-tag {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  padding: 6px 12px 6px 10px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: color-mix(in srgb, var(--surface) 70%, transparent);
  font-family: var(--mono);
  font-size: 10.5px;
  letter-spacing: 0.1em;
  color: var(--muted);
  text-transform: uppercase;
}

.pulse {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--accent-bright);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent-bright) 18%, transparent);
  animation: pulse 2.4s ease-in-out infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 1;
  }
  50% {
    opacity: 0.35;
  }
}

.hero-title {
  margin-top: clamp(18px, 2.4vw, 28px);
  font-family: var(--serif);
  font-weight: 600;
  font-size: clamp(38px, 5.4vw, 72px);
  line-height: 1.2;
  letter-spacing: 0.005em;
}

.hero-title .accent {
  position: relative;
  color: var(--accent);
}

.hero-title .accent::after {
  content: '';
  position: absolute;
  right: 0;
  bottom: 0.08em;
  left: 0;
  height: 0.06em;
  background: color-mix(in srgb, var(--accent) 30%, transparent);
}

.hero-lead {
  max-width: 33em;
  margin-top: clamp(20px, 2.4vw, 30px);
  font-size: clamp(15px, 1.15vw, 16px);
  line-height: 2.05;
  color: var(--ink-2);
}

.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 32px;
}

.hero-stats {
  display: flex;
  gap: clamp(24px, 4vw, 48px);
  margin-top: clamp(30px, 4vw, 44px);
  padding-top: 24px;
  border-top: 1px solid var(--line);
}

.hero-stats div {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.hero-stats dt {
  font-family: var(--mono);
  font-size: clamp(18px, 2vw, 22px);
  font-weight: 500;
  letter-spacing: -0.01em;
  color: var(--ink);
}

.hero-stats dd {
  margin: 0;
  font-size: 11.5px;
  letter-spacing: 0.04em;
  color: var(--muted);
}

/* 右侧：终端窗口 */
.hero-panel {
  position: relative;
}

.console {
  border: 1px solid var(--line);
  border-radius: var(--r);
  background: var(--surface);
  box-shadow: var(--shadow-m);
  overflow: hidden;
}

.console-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 38px;
  padding: 0 14px;
  border-bottom: 1px solid var(--line-soft);
  background: color-mix(in srgb, var(--paper-2) 70%, transparent);
}

.dots {
  display: inline-flex;
  gap: 5px;
}

.dots i {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--line-strong);
}

.dots i:first-child {
  background: color-mix(in srgb, var(--accent) 55%, transparent);
}

.console-path {
  font-family: var(--mono);
  font-size: 10.5px;
  letter-spacing: 0.06em;
  color: var(--muted);
}

.console-shell {
  margin-left: auto;
  padding: 2px 7px;
  border: 1px solid var(--line);
  border-radius: 4px;
  font-family: var(--mono);
  font-size: 9px;
  letter-spacing: 0.1em;
  color: var(--muted);
  text-transform: uppercase;
}

.console-body {
  padding: 18px 20px 20px;
  overflow-x: auto;
  font-family: var(--mono);
  font-size: 12.5px;
  line-height: 2;
}

.console-line {
  display: flex;
  align-items: baseline;
  white-space: nowrap;
}

.prompt {
  flex: none;
  margin-right: 9px;
  color: var(--accent);
  font-weight: 500;
}

.console-line.is-cmd {
  color: var(--ink);
}

.console-line.is-dim {
  color: var(--muted);
}

.console-line.is-ok {
  color: var(--accent);
}

.caret {
  display: inline-block;
  width: 7px;
  height: 14px;
  background: var(--accent);
  animation: blink 1.1s steps(2, start) infinite;
}

@keyframes blink {
  50% {
    opacity: 0;
  }
}

/* 卡片底部的星标 + 许可证 */
.panel-foot {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 18px;
  margin-top: 18px;
  padding-left: 2px;
}

.star-card {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 10px 14px;
  border: 1px solid var(--line);
  border-radius: var(--r-sm);
  background: var(--surface);
  box-shadow: var(--shadow-s);
}

.star-card__num {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-family: var(--mono);
  font-size: 16px;
  font-weight: 500;
  color: var(--ink);
}

.star-card__num .icon {
  color: var(--accent);
}

.star-card__text {
  font-size: 10.5px;
  line-height: 1.5;
  color: var(--muted);
}

.panel-note {
  font-family: var(--mono);
  font-size: 9px;
  line-height: 1.8;
  letter-spacing: 0.14em;
  text-align: right;
  color: var(--muted-2);
}

@media (max-width: 980px) {
  .hero-grid {
    grid-template-columns: 1fr;
  }

  .hero-panel {
    order: 2;
  }
}

@media (max-width: 620px) {
  .console-body {
    padding: 14px 14px 16px;
    font-size: 10.5px;
    line-height: 1.95;
  }

  .console-line.is-dim {
    display: none;
  }

  .panel-foot {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }

  .panel-note {
    text-align: left;
  }

  .hero-stats {
    gap: 20px;
  }
}
</style>
