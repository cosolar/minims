import docsShot from '../assets/shots/docs.webp'
import deskShot from '../assets/shots/desk.webp'
import noteShot from '../assets/shots/note.webp'
import whoShot from '../assets/shots/who.webp'
import speedShot from '../assets/shots/speed.webp'

export interface ProductFeature {
  title: string
  text: string
}

export interface Product {
  id: string
  no: string
  kicker: string
  name: string
  cn: string
  domain: string
  tagline: string
  description: string
  features: ProductFeature[]
  stack: string
  license: string
  siteUrl: string
  repoUrl: string
  siteCta: string
  image: string
  imageAlt: string
  imageNote: string
}

export const products: Product[] = [
  {
    id: 'docs',
    no: '01',
    kicker: 'Knowledge base',
    name: 'MiniDocs',
    cn: '极简智库',
    domain: 'docs.minims.cn',
    tagline: '让 Markdown，成为你的知识门户。',
    description:
      '一套可以自己部署的知识库。多库独立管理、树形目录、全文检索、分享口令与细粒度权限——把文档交给需要的人，只需要一条链接，不必让对方注册账号。',
    features: [
      {
        title: '多知识库，树形结构',
        text: '一个站点容纳多套知识体系，目录随内容生长，标题即导航。',
      },
      {
        title: '原生 Markdown',
        text: 'GFM、Mermaid、KaTeX 与提示块，写作时看到的就是最终排版。',
      },
      {
        title: '分享始终可控',
        text: '整库或单篇分享，口令、有效期、短链与访问统计都在你手里。',
      },
    ],
    stack: 'Java 17 · Spring Boot · SQLite / MySQL',
    license: 'Apache-2.0',
    siteUrl: 'https://docs.minims.cn',
    repoUrl: 'https://github.com/cosolar/minidocs',
    siteCta: '打开在线演示',
    image: docsShot,
    imageAlt: 'MiniDocs 极简智库的宣传图：青绿色调，三栏文档阅读界面',
    imageNote: '三栏阅读 · 真实界面',
  },
  {
    id: 'desk',
    no: '02',
    kicker: 'Workspace',
    name: 'MiniDesk',
    cn: '极简工作台',
    domain: 'desk.minims.cn',
    tagline: '一个首页，收住工作、学习与生活。',
    description:
      '可自托管的个人效率工作台：待办、日历、笔记、项目、记账、学习记录都从同一个首页进入。默认一个 SQLite 文件就是全部，多账号严格隔离，管理员也读不到别人的正文。',
    features: [
      {
        title: '一个首页，三大板块',
        text: '工作、学习、生活共 13 个功能页，共用一套待办与一个日历。',
      },
      {
        title: '一个入口，一件事',
        text: '笔记、书签、网盘、提醒与 Ctrl+K 全局搜索，各归其位。',
      },
      {
        title: '运维也算功能',
        text: 'Quartz 定时任务、在线备份恢复、写操作审计，开箱即用。',
      },
    ],
    stack: 'Spring Boot 3 · Vue 3 · SQLite / MySQL',
    license: 'MIT',
    siteUrl: 'https://desk.minims.cn',
    repoUrl: 'https://github.com/cosolar/minidesk',
    siteCta: '打开工作台',
    image: deskShot,
    imageAlt:
      'MiniDesk 极简工作台宣传图：青绿背景，显示器与手机上的工作台首页，含待办、日程、文档与团队模块',
    imageNote: '统一入口 · 真实界面',
  },
  {
    id: 'note',
    no: '03',
    kicker: 'Halo theme',
    name: 'MiniNote',
    cn: '极简笔记',
    domain: 'note.minims.cn',
    tagline: '让博客更美好，让写作回到文字本身。',
    description:
      '为 Halo 2.x 打造的现代博客主题。内容优先的排版、明暗双模、悬浮目录与阅读进度——把力气花在阅读体验上，而不是堆满首页的装饰。',
    features: [
      {
        title: '为长文而设计',
        text: '悬浮目录、阅读进度与零依赖图片查看器，长文章也读得从容。',
      },
      {
        title: '后台可调',
        text: '轮播、侧栏、动态背景与登录页全部可视化配置，不必改代码。',
      },
      {
        title: '与极简智库打通',
        text: '知识库列表与三栏阅读页，博客和文档共享同一套阅读体验。',
      },
    ],
    stack: 'Halo 2.x · Thymeleaf · Vite',
    license: 'GPL-3.0',
    siteUrl: 'https://note.minims.cn',
    repoUrl: 'https://github.com/cosolar/halo-theme-cosolar',
    siteCta: '在线预览',
    image: noteShot,
    imageAlt: '极简笔记 Halo 主题宣传图：青绿山水背景，笔记本与手机上的博客首页',
    imageNote: '内容优先 · 明暗双模',
  },
  {
    id: 'who',
    no: '04',
    kicker: 'Résumé',
    name: 'MiniWho',
    cn: '极简简历',
    domain: 'who.minims.cn',
    tagline: '把履历写清楚，让机会看见你。',
    description:
      '一套开源、免费、可自托管的在线简历工作台。结构化模块代替花哨排版，A4 模板实时预览，服务端导出 PDF；分享链接可加密码与有效期，隐私留在自己手里。',
    features: [
      {
        title: '结构化编辑',
        text: '18 种内容模块，边填边看 A4 效果，内容永远比装饰重要。',
      },
      {
        title: '12 套官方模板',
        text: '单栏、双栏、时间轴、色带，也支持导入与分享社区模板包。',
      },
      {
        title: '五维简历诊断',
        text: '完整度、匹配度、表达、量化与格式，规则透明、结果可复现。',
      },
    ],
    stack: 'Spring Boot 3 · Vue 3 · Element Plus',
    license: 'Apache-2.0',
    siteUrl: 'https://who.minims.cn',
    repoUrl: 'https://github.com/cosolar/miniwho',
    siteCta: '免费制作简历',
    image: whoShot,
    imageAlt: '极简简历宣传图：笔记本与手机上的在线简历编辑器',
    imageNote: '结构化填写 · A4 实时排版',
  },
  {
    id: 'speed',
    no: '05',
    kicker: 'File drop',
    name: 'MiniSpeed',
    cn: '极简快传',
    domain: 'speed.minims.cn',
    tagline: '像取快递一样取文件。',
    description:
      '可自托管的文件与文本分享服务。不登录也能上传，拿到 6 位提取码，对方输入即可取件。聊天会压画质、邮箱限附件、网盘要注册——这里只保留最直接的那个动作。',
    features: [
      {
        title: '免登录也能传',
        text: '拖拽上传、单文件 10 GB、分片与断点续传，相同内容直接秒传。',
      },
      {
        title: '加密后再落盘',
        text: 'AES-256-GCM 分块加密，提取码只留 HMAC 索引，拖库也还原不出。',
      },
      {
        title: '到期即销毁',
        text: '有效期与取件次数可配，下载走 5 分钟短时效票据，阅后即焚。',
      },
    ],
    stack: 'FastAPI · Vue 3 · SQLite / MySQL',
    license: 'AGPL-3.0',
    siteUrl: 'https://speed.minims.cn',
    repoUrl: 'https://github.com/cosolar/minispeed',
    siteCta: '打开在线版',
    image: speedShot,
    imageAlt: '极简快传宣传图：笔记本与手机上的上传取件界面，旁边有加密盾牌与快递箱',
    imageNote: '6 位提取码 · 加密落盘',
  },
]

export interface RepoInfo {
  name: string
  title: string
  cn: string
  stack: string
  license: string
  url: string
}

/** 顺序与 products 保持一致，供开源面板与 GitHub 数据使用 */
export const repos: RepoInfo[] = [
  {
    name: 'minidocs',
    title: 'MiniDocs',
    cn: '极简智库',
    stack: 'Spring Boot · SQLite',
    license: 'Apache-2.0',
    url: 'https://github.com/cosolar/minidocs',
  },
  {
    name: 'minidesk',
    title: 'MiniDesk',
    cn: '极简工作台',
    stack: 'Spring Boot 3 · Vue 3',
    license: 'MIT',
    url: 'https://github.com/cosolar/minidesk',
  },
  {
    name: 'halo-theme-cosolar',
    title: 'MiniNote',
    cn: '极简笔记',
    stack: 'Halo 2.x · Thymeleaf',
    license: 'GPL-3.0',
    url: 'https://github.com/cosolar/halo-theme-cosolar',
  },
  {
    name: 'miniwho',
    title: 'MiniWho',
    cn: '极简简历',
    stack: 'Spring Boot 3 · Vue 3',
    license: 'Apache-2.0',
    url: 'https://github.com/cosolar/miniwho',
  },
  {
    name: 'minispeed',
    title: 'MiniSpeed',
    cn: '极简快传',
    stack: 'FastAPI · Vue 3',
    license: 'AGPL-3.0',
    url: 'https://github.com/cosolar/minispeed',
  },
]
