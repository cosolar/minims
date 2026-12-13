<div align="center">

<img src="public/favicon.png" width="72" alt="Minims Logo" />

# 极简软件 · Minims

**把复杂留给自己，把简单留给你。**

[![Vue 3](https://img.shields.io/badge/Vue-3.x-42b883?logo=vuedotjs&logoColor=white)](https://vuejs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-6.x-646cff?logo=vite&logoColor=white)](https://vitejs.dev)
[![Version](https://img.shields.io/badge/version-1.1.0-0a5f4a)](https://github.com/cosolar/minims/releases)

**www.minims.cn** · 极简软件官方门户 · 纯静态、无后端、无追踪

[在线访问](https://www.minims.cn) · [问题反馈](https://github.com/cosolar/minims/issues)

<img src="public/og-cover.png" alt="Minims 官网预览" width="880" />

</div>

---

## 关于

极简软件（Minims）是 [Cosolar](https://github.com/cosolar) 维护的独立开源项目集合。名字里的 Mini 不是简陋，而是克制：去掉不必要的功能、装饰和打扰，只留下真正要解决的问题。

这个仓库是品牌门户站——一张单页，讲清楚我们是谁、做了哪五件事、为什么这样做。纯前端实现（Vue 3 + Vite，无 UI 框架），直接部署在任意静态托管上。

## 特性

- **开源技术风视觉** — 纸感底色 + 单档青绿 + 发丝线 + 等宽字体标签，靠编号与秩序而非渐变堆气氛
- **五款产品矩阵** — 每款一条横向展示：宣传图、三件事、许可证与技术栈、体验与源码入口
- **首屏终端卡片** — 用真实的 `git clone` / `docker compose up -d` 说明「怎么跑起来」，不做假界面
- **GitHub 实时数据** — 五个仓库的星标与更新时间客户端直连 GitHub API，30 分钟缓存 + 静态兜底
- **明暗双主题** — 一键切换，`localStorage` 持久化，无闪屏初始化
- **SEO 友好** — Meta / Open Graph（重新绘制的分享封面）/ JSON-LD 五款产品 / sitemap / robots
- **无障碍与动效** — 语义化标签、焦点样式、`prefers-reduced-motion` 降级、320–1920px 全宽适配

## 旗下开源项目

| 项目 | 简介 | 在线体验 | 源码 | 许可证 |
| --- | --- | --- | --- | --- |
| **MiniDocs** 极简智库 | 开源 Markdown 知识库，多库管理、全文检索、可控分享 | [docs.minims.cn](https://docs.minims.cn) | [cosolar/minidocs](https://github.com/cosolar/minidocs) | Apache-2.0 |
| **MiniDesk** 极简工作台 | 待办、日历、笔记、项目、记账与学习记录共用一个首页 | [desk.minims.cn](https://desk.minims.cn) | [cosolar/minidesk](https://github.com/cosolar/minidesk) | MIT |
| **MiniNote** 极简笔记 | 为 Halo 2.x 打造的内容优先博客主题（仓库名仍为 halo-theme-cosolar） | [note.minims.cn](https://note.minims.cn) | [cosolar/halo-theme-cosolar](https://github.com/cosolar/halo-theme-cosolar) | GPL-3.0 |
| **MiniWho** 极简简历 | 开源可自托管的在线简历工作台，服务端导出 PDF | [who.minims.cn](https://who.minims.cn) | [cosolar/miniwho](https://github.com/cosolar/miniwho) | Apache-2.0 |
| **MiniSpeed** 极简快传 | 免登录上传、6 位提取码、加密落盘、到期销毁 | [speed.minims.cn](https://speed.minims.cn) | [cosolar/minispeed](https://github.com/cosolar/minispeed) | AGPL-3.0 |

## 快速开始

```bash
# 安装依赖
npm install

# 本地开发
npm run dev

# 类型检查 + 生产构建
npm run build

# 预览生产构建
npm run preview
```

环境要求：Node.js ≥ 20。

## 目录结构

```
├── public/              # 静态资源（favicon、OG 图、sitemap、robots）
├── src/
│   ├── assets/shots/    # 产品宣传图与界面截图（WebP）
│   ├── components/      # 页面区块与通用组件
│   ├── composables/     # 主题切换、GitHub 数据
│   ├── data/            # 产品数据（单数据源）
│   ├── directives/      # v-reveal 滚动入场
│   └── styles/          # 设计变量与基础组件（区块样式在各自 SFC 内）
├── index.html
└── vite.config.ts
```

## 部署

`npm run build` 产出纯静态 `dist/`，任意静态托管均可：

- Nginx / OpenResty：`root` 指向 `dist`，SPA 回退 `try_files $uri /index.html;`
- 或托管到 GitHub Pages、Vercel、Netlify、Cloudflare Pages 等平台

## 相关仓库

[![minidocs](https://img.shields.io/badge/GitHub-minidocs-0a5f4a?logo=github)](https://github.com/cosolar/minidocs)
[![minidesk](https://img.shields.io/badge/GitHub-minidesk-0a5f4a?logo=github)](https://github.com/cosolar/minidesk)
[![halo-theme-cosolar](https://img.shields.io/badge/GitHub-halo--theme--cosolar-0a5f4a?logo=github)](https://github.com/cosolar/halo-theme-cosolar)
[![miniwho](https://img.shields.io/badge/GitHub-miniwho-0a5f4a?logo=github)](https://github.com/cosolar/miniwho)
[![minispeed](https://img.shields.io/badge/GitHub-minispeed-0a5f4a?logo=github)](https://github.com/cosolar/minispeed)

---

<div align="center">

**Minims** · 半年后再打开，它依然简单、依然好用。

</div>
