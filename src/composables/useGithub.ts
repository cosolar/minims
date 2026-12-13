import { reactive, readonly, ref } from 'vue'

export type RepoName = 'minidocs' | 'minidesk' | 'halo-theme-cosolar' | 'miniwho' | 'minispeed'

export interface RepoStat {
  stars: number
  pushedAt: string
  htmlUrl: string
}

const REPOS: RepoName[] = ['minidocs', 'minidesk', 'halo-theme-cosolar', 'miniwho', 'minispeed']
const CACHE_KEY = 'minims:github:v2'
const CACHE_TTL = 30 * 60 * 1000

/* 构建时的真实值，请求失败或首次渲染时先顶上 */
const FALLBACK: Record<RepoName, RepoStat> = {
  minidocs: {
    stars: 7,
    pushedAt: '2026-12-10T00:11:20Z',
    htmlUrl: 'https://github.com/cosolar/minidocs',
  },
  minidesk: {
    stars: 2,
    pushedAt: '2026-11-20T02:09:25Z',
    htmlUrl: 'https://github.com/cosolar/minidesk',
  },
  'halo-theme-cosolar': {
    stars: 27,
    pushedAt: '2026-12-10T06:24:37Z',
    htmlUrl: 'https://github.com/cosolar/halo-theme-cosolar',
  },
  miniwho: {
    stars: 12,
    pushedAt: '2026-12-04T05:22:16Z',
    htmlUrl: 'https://github.com/cosolar/miniwho',
  },
  minispeed: {
    stars: 1,
    pushedAt: '2026-12-13T02:34:57Z',
    htmlUrl: 'https://github.com/cosolar/minispeed',
  },
}

interface CachePayload {
  at: number
  data: Partial<Record<RepoName, RepoStat>>
}

function readCache(): CachePayload | null {
  try {
    const raw = localStorage.getItem(CACHE_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as CachePayload
    if (!parsed || typeof parsed.at !== 'number' || !parsed.data) return null
    return parsed
  } catch {
    return null
  }
}

const cache = readCache()
const stats = reactive<Record<RepoName, RepoStat>>({ ...FALLBACK })
if (cache) {
  for (const name of REPOS) {
    const item = cache.data[name]
    if (item && typeof item.stars === 'number' && typeof item.pushedAt === 'string') {
      stats[name] = item
    }
  }
}

const loading = ref(false)
const failed = ref(false)
const lastFetchedAt = ref<number | null>(cache?.at ?? null)
let started = false

async function refresh() {
  if (loading.value) return
  loading.value = true
  failed.value = false

  try {
    const results = await Promise.allSettled(
      REPOS.map(async (name) => {
        const response = await fetch(`https://api.github.com/repos/cosolar/${name}`, {
          headers: { Accept: 'application/vnd.github+json' },
        })
        if (!response.ok) throw new Error(`GitHub API ${response.status}`)
        const data = (await response.json()) as {
          stargazers_count: number
          pushed_at: string
          html_url: string
        }
        return [
          name,
          {
            stars: data.stargazers_count,
            pushedAt: data.pushed_at,
            htmlUrl: data.html_url,
          },
        ] as const
      }),
    )

    let updated = 0
    for (const result of results) {
      if (result.status === 'fulfilled') {
        const [name, stat] = result.value
        stats[name] = stat
        updated += 1
      }
    }

    if (updated === 0) throw new Error('GitHub API unavailable')

    failed.value = updated < REPOS.length
    lastFetchedAt.value = Date.now()
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data: stats }))
    } catch {
      /* 忽略存储失败 */
    }
  } catch {
    failed.value = true
  } finally {
    loading.value = false
  }
}

export function useGithubStats() {
  if (!started) {
    started = true
    const cacheIsFresh = cache && Date.now() - cache.at < CACHE_TTL
    if (!cacheIsFresh) void refresh()
  }

  return {
    stats,
    loading: readonly(loading),
    failed: readonly(failed),
    lastFetchedAt: readonly(lastFetchedAt),
    refresh,
  }
}

export function formatStars(value: number): string {
  return new Intl.NumberFormat('zh-CN').format(value)
}

export function formatUpdated(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return '最近更新'

  const today = new Date()
  const startOfToday = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate())
  const startOfDate = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
  const days = Math.round((startOfToday - startOfDate) / 86400000)

  if (days <= 0) return '今天更新'
  if (days === 1) return '昨天更新'
  if (days < 30) return `${days} 天前更新`
  return `${date.getMonth() + 1} 月 ${date.getDate()} 日更新`
}

export function formatFullDate(iso: string): string {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return iso
  return new Intl.DateTimeFormat('zh-CN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date)
}
