<script setup lang="ts">
import { ref } from 'vue'
import { repos } from '../data/products'
import {
  formatFullDate,
  formatStars,
  formatUpdated,
  useGithubStats,
  type RepoName,
} from '../composables/useGithub'
import AppIcon from './AppIcon.vue'

const { stats, loading, failed } = useGithubStats()

const cloneCommand = 'git clone https://github.com/cosolar/minispeed.git'
const copied = ref(false)
let timer: number | undefined

function legacyCopy(text: string): boolean {
  const area = document.createElement('textarea')
  area.value = text
  area.setAttribute('readonly', '')
  area.style.position = 'fixed'
  area.style.opacity = '0'
  document.body.appendChild(area)
  area.select()
  let ok = false
  try {
    ok = document.execCommand('copy')
  } catch {
    ok = false
  }
  area.remove()
  return ok
}

async function copyCommand() {
  let ok = false
  try {
    await navigator.clipboard.writeText(cloneCommand)
    ok = true
  } catch {
    ok = legacyCopy(cloneCommand)
  }
  if (!ok) return

  copied.value = true
  window.clearTimeout(timer)
  timer = window.setTimeout(() => (copied.value = false), 1800)
}

const promises = [
  {
    title: '没有遥测',
    text: '页面不引第三方统计脚本，产品也不回传使用数据。日志留在你的磁盘上。',
  },
  {
    title: '一个目录就是备份',
    text: '默认 SQLite，数据、密文、密钥都在 ./data。拷贝走就等于备份完。',
  },
  {
    title: '四种许可证',
    text: 'MIT、Apache-2.0、GPL-3.0、AGPL-3.0，按产品性质挑选，不玩模糊授权。',
  },
]
</script>

<template>
  <section id="opensource" class="section opensource" aria-labelledby="opensource-title">
    <div class="wrap">
      <header class="head">
        <div>
          <p class="eyebrow" v-reveal>
            <span class="eyebrow__num">02</span>
            开源
          </p>
          <h2 id="opensource-title" class="display" v-reveal="60">
            代码在这儿，<br />数据在<em>你</em>那儿。
          </h2>
        </div>
        <p class="lead head-lead" v-reveal="120">
          五款产品全部开放源代码，也都能部署在你自己的服务器上。默认 SQLite，可选 MySQL；不依赖闭源服务，没有遥测，也不会在你离开时带走你的内容。
        </p>
      </header>

      <div class="repo-card" v-reveal="80">
        <div class="repo-head">
          <span class="repo-head__title">
            <AppIcon name="github" :size="14" />
            开源仓库
            <span class="repo-count">{{ repos.length }}</span>
          </span>
          <span class="repo-live">
            <i class="dot" :class="{ 'is-pulsing': loading }" aria-hidden="true"></i>
            {{ failed ? 'CACHED FROM GITHUB' : 'LIVE FROM GITHUB' }}
          </span>
        </div>

        <ul class="repo-list">
          <li v-for="repo in repos" :key="repo.name">
            <a
              class="repo-row"
              :href="repo.url"
              :title="repo.url"
              target="_blank"
              rel="noopener noreferrer"
              :aria-label="`打开 ${repo.title} 仓库（cosolar/${repo.name}）`"
            >
              <span class="repo-main">
                <span class="repo-name">{{ repo.title }}</span>
                <span class="repo-cn">{{ repo.cn }}</span>
                <span class="repo-stack">{{ repo.stack }}</span>
              </span>
              <span class="repo-license">{{ repo.license }}</span>
              <span class="repo-stars" :title="`${formatStars(stats[repo.name as RepoName].stars)} 个 Star`">
                <AppIcon name="star" :size="12" />
                {{ formatStars(stats[repo.name as RepoName].stars) }}
              </span>
              <span class="repo-updated" :title="formatFullDate(stats[repo.name as RepoName].pushedAt)">
                {{ formatUpdated(stats[repo.name as RepoName].pushedAt) }}
              </span>
              <AppIcon name="arrow" :size="13" class="repo-arrow" />
            </a>
          </li>
        </ul>

        <div class="clone-bar">
          <span class="clone-prompt" aria-hidden="true">$</span>
          <code>{{ cloneCommand }}</code>
          <button class="clone-btn" type="button" @click="copyCommand">
            <AppIcon :name="copied ? 'check' : 'copy'" :size="13" />
            {{ copied ? '已复制' : '复制' }}
          </button>
        </div>
      </div>

      <div class="promises">
        <article v-for="(item, index) in promises" :key="item.title" v-reveal="index * 70">
          <span class="promise-no">{{ `0${index + 1}` }}</span>
          <h3>{{ item.title }}</h3>
          <p>{{ item.text }}</p>
        </article>
      </div>

      <p class="repo-note" v-reveal>
        Star 与更新时间来自 GitHub API，每 30 分钟刷新一次，失败时回落到最近一次缓存。
      </p>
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

.repo-card {
  margin-top: clamp(32px, 4vw, 52px);
  border: 1px solid var(--line);
  border-radius: var(--r);
  background: color-mix(in srgb, var(--surface) 82%, transparent);
  overflow: hidden;
}

.repo-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 13px 18px;
  border-bottom: 1px solid var(--line);
  background: color-mix(in srgb, var(--paper-2) 55%, transparent);
  font-family: var(--mono);
  font-size: 10px;
  letter-spacing: 0.12em;
  color: var(--muted);
  text-transform: uppercase;
}

.repo-head__title {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  color: var(--ink-2);
}

.repo-count {
  padding: 1px 6px;
  border: 1px solid var(--line);
  border-radius: 4px;
  font-size: 9.5px;
  color: var(--muted);
}

.repo-live {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--accent-bright);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--accent-bright) 16%, transparent);
}

.dot.is-pulsing {
  animation: blink 1.6s ease-in-out infinite;
}

@keyframes blink {
  50% {
    opacity: 0.3;
  }
}

.repo-list li + li .repo-row {
  border-top: 1px solid var(--line-soft);
}

.repo-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 108px 76px 106px 18px;
  align-items: center;
  gap: 8px;
  padding: 14px 18px;
  transition: background-color 0.24s var(--ease);
}

.repo-row:hover {
  background: color-mix(in srgb, var(--accent-wash) 55%, transparent);
}

.repo-main {
  display: flex;
  align-items: baseline;
  gap: 10px;
  min-width: 0;
}

.repo-name {
  font-family: var(--mono);
  font-size: 12.5px;
  color: var(--ink);
  white-space: nowrap;
}

.repo-cn {
  font-size: 12px;
  color: var(--muted);
  white-space: nowrap;
}

.repo-stack {
  overflow: hidden;
  font-size: 11px;
  color: var(--muted-2);
  text-overflow: ellipsis;
  white-space: nowrap;
}

.repo-license,
.repo-stars,
.repo-updated {
  font-family: var(--mono);
  font-size: 10.5px;
  color: var(--muted);
  white-space: nowrap;
}

.repo-stars {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--ink-2);
}

.repo-stars .icon {
  color: var(--accent);
}

.repo-arrow {
  color: var(--muted-2);
  opacity: 0;
  transition:
    opacity 0.24s var(--ease),
    transform 0.24s var(--ease);
}

.repo-row:hover .repo-arrow {
  opacity: 1;
  transform: translate(2px, -2px);
}

.clone-bar {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 18px;
  border-top: 1px solid var(--line);
  background: color-mix(in srgb, var(--paper-2) 40%, transparent);
  font-size: 12px;
}

.clone-prompt {
  flex: none;
  font-family: var(--mono);
  color: var(--accent);
}

.clone-bar code {
  overflow-x: auto;
  font-size: 11.5px;
  color: var(--ink-2);
  white-space: nowrap;
}

.clone-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: none;
  margin-left: auto;
  padding: 5px 11px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: var(--surface);
  font-size: 11.5px;
  color: var(--ink-2);
  cursor: pointer;
  transition:
    border-color 0.24s var(--ease),
    color 0.24s var(--ease);
}

.clone-btn:hover {
  border-color: var(--accent);
  color: var(--accent);
}

.promises {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1px;
  margin-top: clamp(28px, 3.4vw, 44px);
  border: 1px solid var(--line);
  border-radius: var(--r);
  background: var(--line-soft);
  overflow: hidden;
}

.promises article {
  padding: 22px 22px 24px;
  background: var(--surface);
}

.promise-no {
  font-family: var(--mono);
  font-size: 10px;
  color: var(--accent);
}

.promises h3 {
  margin-top: 8px;
  font-size: 14.5px;
  font-weight: 600;
  letter-spacing: 0.01em;
}

.promises p {
  margin-top: 6px;
  font-size: 12.5px;
  line-height: 1.9;
  color: var(--muted);
}

.repo-note {
  margin-top: 16px;
  font-size: 11.5px;
  color: var(--muted-2);
}

@media (max-width: 900px) {
  .head {
    grid-template-columns: 1fr;
    align-items: start;
  }

  .repo-row {
    grid-template-columns: minmax(0, 1fr) auto;
    align-items: center;
    row-gap: 5px;
  }

  .repo-main {
    flex-direction: column;
    gap: 3px;
  }

  .repo-stack,
  .repo-updated,
  .repo-arrow {
    display: none;
  }

  .repo-stars {
    grid-column: 2;
    grid-row: 1;
    justify-self: end;
  }

  .repo-license {
    grid-column: 1;
    grid-row: 2;
    font-size: 10px;
    color: var(--muted-2);
  }

  .promises {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 560px) {
  .repo-main {
    flex-direction: column;
    gap: 2px;
  }

  .clone-bar code {
    font-size: 10.5px;
  }
}
</style>
