# Project-003 博客网站 — 设计规范 v2

> 基于调研报告返工，对标 paco.me / leerob.com / joshwcomeau.com
> 版本：v2 | 日期：2026-03-17

---

## 一、技术栈

| 层 | 选型 | 说明 |
|---|------|------|
| 框架 | Astro 5 + React Islands | 静态为主，交互部分按需水合 |
| 样式 | Tailwind CSS 4 + CSS 自定义属性 | 灰度系统、色彩系统全部用变量管理 |
| 动效 | Framer Motion + CSS transitions | FM 用于页面过渡和元素入场，CSS transitions 用于微交互 |
| 内容 | MDX | Markdown 中嵌入交互组件 |
| 部署 | Vercel | 边缘渲染 + 自动 CDN |
| 字体加载 | `font-display: swap` + 子集化 | 避免 FOUT，控制中文字体包体积 |

---

## 二、完整配色系统

以深色主题为主，参考 Lee Robinson 的纯黑底 + Paco Coursey 的灰度层级系统。

### 2.1 背景层级

| Token | 色值 | 用途 |
|-------|------|------|
| `--bg-root` | `#0A0A0A` | 页面底色（参考 leerob.com 的纯黑底） |
| `--bg-surface` | `#111111` | 卡片、区块背景 |
| `--bg-elevated` | `#191919` | 悬停态卡片、弹出层 |
| `--bg-overlay` | `rgba(255,255,255,0.04)` | 半透明叠加层（参考 joshwcomeau.com 的卡片背景） |

### 2.2 文字层级

| Token | 色值 | 用途 |
|-------|------|------|
| `--text-primary` | `#EDEDED` | 标题、正文主体 |
| `--text-secondary` | `#A0A0A0` | 日期、标签、辅助说明 |
| `--text-tertiary` | `#666666` | 占位符、禁用态 |
| `--text-quaternary` | `#444444` | 分割线、极弱信息 |

### 2.3 强调色

| Token | 色值 | 用途 |
|-------|------|------|
| `--accent` | `#6366F1` | 链接、按钮、活跃态（靛蓝，介于 Lee Robinson 的蓝和 Josh Comeau 的紫之间） |
| `--accent-hover` | `#818CF8` | 链接悬停态 |
| `--accent-subtle` | `rgba(99,102,241,0.1)` | 标签背景、代码块行高亮 |
| `--accent-gradient` | `linear-gradient(135deg, #6366F1, #A855F7)` | 特殊装饰用（参考 joshwcomeau.com 的渐变点缀） |

### 2.4 边框与分割

| Token | 色值 | 用途 |
|-------|------|------|
| `--border-subtle` | `#1E1E1E` | 卡片边框、区块分割 |
| `--border-default` | `#2E2E2E` | 输入框边框 |
| `--border-hover` | `#3E3E3E` | 悬停态边框 |

### 2.5 亮色主题变量（通过 `data-theme="light"` 切换）

| Token | 亮色值 |
|-------|--------|
| `--bg-root` | `#FAFAFA` |
| `--bg-surface` | `#F0F0F0` |
| `--bg-elevated` | `#E8E8E8` |
| `--bg-overlay` | `rgba(0,0,0,0.03)` |
| `--text-primary` | `#171717` |
| `--text-secondary` | `#666666` |
| `--text-tertiary` | `#999999` |
| `--text-quaternary` | `#CCCCCC` |
| `--accent` | `#4F46E5`（稍深，保证亮色背景上的对比度） |
| `--accent-hover` | `#6366F1` |
| `--accent-subtle` | `rgba(79,70,229,0.08)` |
| `--border-subtle` | `#E5E5E5` |
| `--border-default` | `#D4D4D4` |
| `--border-hover` | `#A3A3A3` |

---

## 三、完整字体系统

参考 Paco Coursey 的单一字体系列 + Lee Robinson 的字号对比策略。

### 3.1 字体族

- 西文：`Inter`（Variable Font，400-600）
- 中文：`"Noto Sans SC"`（400/500/600）
- 代码：`"JetBrains Mono"`（400）
- 回退：`system-ui, -apple-system, sans-serif`

### 3.2 字号规范

| Token | 字号 | 字重 | 行高 | 用途 |
|-------|------|------|------|------|
| `--text-hero` | `clamp(36px, 5vw, 48px)` | 600 | 1.1 | 首页主标题 |
| `--text-h1` | `30px` | 600 | 1.2 | 文章标题 |
| `--text-h2` | `24px` | 600 | 1.3 | 文章二级标题 |
| `--text-h3` | `20px` | 500 | 1.4 | 文章三级标题 |
| `--text-body` | `16px` | 400 | 1.75 | 正文 |
| `--text-small` | `14px` | 400 | 1.6 | 日期、标签、辅助信息 |
| `--text-xs` | `12px` | 500 | 1.5 | 徽章、极小标注 |
| `--text-code` | `14px` | 400 | 1.6 | 行内代码、代码块 |

### 3.3 字重使用规则

- `400`（Regular）：正文、辅助信息
- `500`（Medium）：导航项、标签、小标题
- `600`（Semibold）：页面标题、文章标题

不使用 300 以下或 700 以上的字重。参考 paco.me 的克制策略。

---

## 四、全局布局

### 4.1 内容区域

- 内容最大宽度：`672px`（参考 paco.me 和 leerob.com，都在 640-700px 之间）
- 页面左右 padding：`24px`（移动端）/ `0`（桌面端居中）
- 区块间距：`64px`（Section 之间）/ `32px`（Section 内部元素之间）

### 4.2 响应式断点

| 断点 | 宽度 | 说明 |
|------|------|------|
| mobile | `< 640px` | 单列，全宽 |
| tablet | `640px - 1024px` | 居中内容区 |
| desktop | `> 1024px` | 居中内容区 + 侧边目录（文章页） |
| wide | `> 1200px` | 文章页显示右侧固定目录导航 |

---

## 五、页面线框设计

### 5.1 导航栏

**参考：paco.me 的极简导航**

```
┌─────────────────────────────────────────────────┐
│  名字                    Blog  Projects  About  │
│  (--text-primary, 16px)  (--text-secondary, 14px)│
└─────────────────────────────────────────────────┘
```

- 位置：页面顶部，`position: sticky`，`top: 0`
- 高度：`64px`
- 背景：`--bg-root` + `backdrop-filter: blur(12px)` + `background: rgba(10,10,10,0.8)`
- 左侧：名字或 Logo，`--text-primary`，`16px`，`font-weight: 500`
- 右侧：导航链接，`--text-secondary`，`14px`，`font-weight: 400`
- 导航链接悬停：颜色过渡到 `--text-primary`，`transition: color 0.2s ease`
- 当前页面：链接颜色为 `--text-primary`
- 移动端：保持不变，导航链接间距从 `32px` 缩小为 `24px`
- 底部分割线：`1px solid --border-subtle`

---

### 5.2 首页

**信息层级：我是谁 → 我的状态 → 我写了什么 → 我做过什么**

参考 paco.me 的结构 + leerob.com 的简洁度。

#### Hero 区域

```
┌─────────────────────────────────────────────────┐
│                                                 │
│  hey, i'm [名字].                               │
│  (--text-hero, --text-primary, font-weight 600) │
│                                                 │
│  [一句话介绍，说明身份和关注领域。                   │
│   两到三句话，自然的语气，不要口号式。]               │
│  (--text-body 16px, --text-secondary,           │
│   max-width 480px, line-height 1.75)            │
│                                                 │
│  ◆ GitHub   ◆ Twitter   ◆ Email                │
│  (图标16px + 文字14px，--text-tertiary,          │
│   间距 16px，悬停变 --text-secondary)             │
│                                                 │
└─────────────────────────────────────────────────┘
```

- 距顶部导航：`120px`（大量留白，让页面"呼吸"）
- 不放头像（参考 paco.me，文字即品牌）
- 社交链接用图标 + 文字，颜色 `--text-tertiary`，悬停变 `--text-secondary`
- `transition: color 0.15s ease`
- 整个 Hero 区域高度约 `280px`

#### Now 区域

**让网站"活"起来（调研报告关键洞察：动态元素让网站有生命力）**

**参考：paco.me 的 "Now" 区块 + leerob.com 的 Spotify 实时状态**

```
┌─────────────────────────────────────────────────┐
│  now                                            │
│  (--text-xs 12px, --text-tertiary,              │
│   text-transform: uppercase,                    │
│   letter-spacing: 0.05em,                       │
│   font-weight: 500)                             │
│                                                 │
│  margin-top: 16px                               │
│                                                 │
│  🎵 正在听: Song Name — Artist                   │
│  📍 城市名                                       │
│  (--text-small 14px, --text-secondary,          │
│   每行 margin-bottom: 8px)                       │
└─────────────────────────────────────────────────┘
```

- 距 Hero 区域：`64px`
- 区块标题样式（后续所有区块标题统一）：全小写、`12px`、`--text-tertiary`、`letter-spacing: 0.05em`、`text-transform: uppercase`、`font-weight: 500`、`margin-bottom: 16px`
- 音乐状态可通过 Spotify API 实时获取，兜底显示「最近播放」
- 整个区域 `padding: 0`，无背景色，无边框，保持与页面融为一体

#### Writing 区域

**参考：paco.me 的文章列表 — 标题左 + 日期右，纯文字行，无卡片**

```
┌─────────────────────────────────────────────────┐
│  writing                                        │
│  (区块标题样式：同 Now 区域)                       │
│                                                 │
│  文章标题一                              2026.03 │
│  ─────────────────────────────────────────────  │
│  文章标题二                              2026.02 │
│  ─────────────────────────────────────────────  │
│  文章标题三                              2026.01 │
│  ─────────────────────────────────────────────  │
│  文章标题四                              2025.12 │
│  ─────────────────────────────────────────────  │
│  文章标题五                              2025.11 │
│                                                 │
│  all posts →                                    │
│  (--accent 14px, margin-top: 16px,              │
│   悬停: --accent-hover + 下划线)                  │
└─────────────────────────────────────────────────┘
```

- 距 Now 区域：`64px`
- 显示最新 5 篇文章
- 每行布局：`display: flex; justify-content: space-between; align-items: baseline`
- 文章标题：`--text-body`（16px），`--text-primary`，`font-weight: 400`
- 日期：`--text-small`（14px），`--text-tertiary`，`white-space: nowrap`，`margin-left: 16px`
- 分割线：`1px solid --border-subtle`
- 每行 padding：`16px 0`
- 悬停效果：
  - 整行背景变 `--bg-surface`
  - `border-radius: 8px`
  - 用负边距扩展点击区域：`padding: 16px`，`margin: 0 -16px`
  - `transition: background 0.15s ease`
  - 文章标题颜色不变（保持克制，不额外加高亮）
- "all posts →" 链接：`--accent`，`14px`，悬停时出现下划线 + 颜色变 `--accent-hover`

#### Projects 区域

**参考：paco.me 的 Projects 区块 — 简洁卡片列表**

```
┌─────────────────────────────────────────────────┐
│  projects                                       │
│  (区块标题样式)                                   │
│                                                 │
│  ┌─────────────────────────────────────────┐    │
│  │  项目名称                          ↗     │    │
│  │  (--text-body 16px, --text-primary,     │    │
│  │   font-weight: 500)                     │    │
│  │                                         │    │
│  │  一句话描述项目的核心价值和功能            │    │
│  │  (--text-small 14px, --text-secondary,  │    │
│  │   margin-top: 4px)                      │    │
│  └─────────────────────────────────────────┘    │
│  间距: 12px                                      │
│  ┌─────────────────────────────────────────┐    │
│  │  项目名称                          ↗     │    │
│  │  一句话描述                              │    │
│  └─────────────────────────────────────────┘    │
│  间距: 12px                                      │
│  ┌─────────────────────────────────────────┐    │
│  │  项目名称                          ↗     │    │
│  │  一句话描述                              │    │
│  └─────────────────────────────────────────┘    │
└─────────────────────────────────────────────────┘
```

- 距 Writing 区域：`64px`
- 卡片样式：
  - `background: --bg-surface`
  - `border: 1px solid --border-subtle`
  - `border-radius: 12px`
  - `padding: 20px`
- 卡片间距：`12px`
- 右上角外链图标 `↗`：`--text-tertiary`，`14px`
- 悬停效果：
  - `border-color` 过渡到 `--border-hover`
  - `background` 过渡到 `--bg-elevated`
  - 外链图标颜色变 `--text-secondary`
  - `transition: all 0.2s ease`
- 展示 3-5 个核心项目，不需要"查看全部"链接（如果项目少的话）

#### 页脚

```
┌─────────────────────────────────────────────────┐
│                                                 │
│  ─────────────────────────────────────────────  │
│  (--border-subtle)                              │
│                                                 │
│  © 2026 名字                                    │
│  (--text-tertiary, --text-xs 12px,              │
│   padding: 32px 0 64px)                         │
│                                                 │
└─────────────────────────────────────────────────┘
```

- 极简页脚，只有版权信息
- 距 Projects 区域：`64px` + 分割线
- 底部留白：`64px`

---

### 5.3 文章列表页（/blog）

```
┌─────────────────────────────────────────────────┐
│  [导航栏]                                        │
│                                                 │
│  margin-top: 120px                              │
│                                                 │
│  Blog                                           │
│  (--text-h1 30px, --text-primary,               │
│   font-weight: 600)                             │
│                                                 │
│  关于代码、设计和其他想法的记录。                    │
│  (--text-body 16px, --text-secondary,           │
│   margin-top: 8px)                              │
│                                                 │
│  margin-top: 32px                               │
│                                                 │
│  [全部]  [技术]  [设计]  [随笔]                   │
│  (14px, 间距 24px,                               │
│   当前态: --text-primary + 下划线 --accent 2px,  │
│   非当前态: --text-tertiary,                     │
│   悬停: --text-secondary,                       │
│   transition: color 0.15s ease)                 │
│                                                 │
│  margin-top: 32px                               │
│                                                 │
│  文章标题一                              2026.03 │
│  ─────────────────────────────────────────────  │
│  文章标题二                              2026.02 │
│  ─────────────────────────────────────────────  │
│  文章标题三                              2026.01 │
│  ─────────────────────────────────────────────  │
│  文章标题四                              2025.12 │
│  ─────────────────────────────────────────────  │
│  文章标题五                              2025.11 │
│  ─────────────────────────────────────────────  │
│  文章标题六                              2025.10 │
│  ─────────────────────────────────────────────  │
│  ...                                            │
│                                                 │
│  [页脚]                                          │
└─────────────────────────────────────────────────┘
```

- 标签筛选不用按钮样式，用纯文字 + 下划线，保持克制（参考 paco.me）
- 下划线样式：`text-underline-offset: 6px`，`text-decoration-thickness: 2px`，`text-decoration-color: --accent`
- 文章列表样式与首页 Writing 区域完全一致
- 显示所有文章，不分页（文章量不大时）；如果超过 30 篇，底部加 "Load more" 按钮
- 标签切换时，文章列表用 Framer Motion 淡入淡出：`opacity 0→1`，`duration: 0.2s`

---

### 5.4 文章详情页

**参考：joshwcomeau.com 的阅读体验 + paco.me 的排版克制**

```
┌─────────────────────────────────────────────────┐
│  [阅读进度条 - fixed top]                         │
│  (height: 2px, --accent-gradient,               │
│   position: fixed, top: 0, z-index: 50)         │
│                                                 │
│  [导航栏]                                        │
│                                                 │
│  margin-top: 120px                              │
│                                                 │
│  文章标题                                        │
│  (--text-h1 30px, --text-primary,               │
│   font-weight: 600, line-height: 1.2)           │
│                                                 │
│  2026年3月17日 · 8 min read                      │
│  (--text-small 14px, --text-tertiary,           │
│   margin-top: 8px)                              │
│                                                 │
│  margin-top: 32px                               │
│  ─────────────────────────────────────────────  │
│  (1px solid --border-subtle)                    │
│  margin-bottom: 32px                            │
│                                                 │
│  ┌─────────── 正文内容区域 ───────────┐          │
│  │                                    │          │
│  │  段落文字                           │          │
│  │  (--text-body 16px, --text-primary, │          │
│  │   line-height: 1.75,               │          │
│  │   max-width: 672px)                │          │
│  │                                    │          │
│  │  段落间距: margin-bottom: 24px      │          │
│  │                                    │          │
│  │  ## 二级标题                        │          │
│  │  (--text-h2 24px, --text-primary,  │          │
│  │   font-weight: 600,                │          │
│  │   margin-top: 48px,                │          │
│  │   margin-bottom: 16px)             │          │
│  │                                    │          │
│  │  ### 三级标题                       │          │
│  │  (--text-h3 20px, --text-primary,  │          │
│  │   font-weight: 500,                │          │
│  │   margin-top: 36px,                │          │
│  │   margin-bottom: 12px)             │          │
│  │                                    │          │
│  │  > 引用块                          │          │
│  │  (border-left: 2px solid --accent, │          │
│  │   padding-left: 20px,              │          │
│  │   color: --text-secondary,         │          │
│  │   font-style: normal,              │          │
│  │   margin: 24px 0)                  │          │
│  │                                    │          │
│  │  ┌── 代码块 ──────────────────┐    │          │
│  │  │  background: --bg-surface  │    │          │
│  │  │  border: 1px solid         │    │          │
│  │  │    --border-subtle         │    │          │
│  │  │  border-radius: 8px       │    │          │
│  │  │  padding: 20px            │    │          │
│  │  │  overflow-x: auto         │    │          │
│  │  │  font: JetBrains Mono     │    │          │
│  │  │    14px / 1.6             │    │          │
│  │  │  margin: 24px 0           │    │          │
│  │  └────────────────────────────┘    │          │
│  │                                    │          │
│  │  行内代码 `code`                    │          │
│  │  (background: --accent-subtle,     │          │
│  │   padding: 2px 6px,                │          │
│  │   border-radius: 4px,              │          │
│  │   font: JetBrains Mono 14px,       │          │
│  │   color: --accent)                 │          │
│  │                                    │          │
│  │  链接样式                           │          │
│  │  (color: --accent,                 │          │
│  │   text-decoration: underline,      │          │
│  │   text-underline-offset: 4px,      │          │
│  │   text-decoration-color:           │          │
│  │     --accent 50% opacity,          │          │
│  │   悬停: text-decoration-color      │          │
│  │     变 --accent 100%)              │          │
│  │                                    │          │
│  │  图片                              │          │
│  │  (border-radius: 8px,              │          │
│  │   margin: 32px 0,                  │          │
│  │   max-width: 100%)                 │          │
│  │                                    │          │
│  │  图片说明文字                       │          │
│  │  (--text-xs 12px, --text-tertiary, │          │
│  │   text-align: center,              │          │
│  │   margin-top: 8px)                 │          │
│  │                                    │          │
│  │  无序列表                           │          │
│  │  (padding-left: 20px,              │          │
│  │   list-style-type: disc,           │          │
│  │   list-style-color: --text-quaternary,│        │
│  │   每项 margin-bottom: 8px)         │          │
│  │                                    │          │
│  │  有序列表                           │          │
│  │  (padding-left: 20px,              │          │
│  │   每项 margin-bottom: 8px)         │          │
│  │                                    │          │
│  │  水平分割线 <hr>                    │          │
│  │  (border: none,                    │          │
│  │   height: 1px,                     │          │
│  │   background: --border-subtle,     │          │
│  │   margin: 48px 0)                  │          │
│  │                                    │          │
│  └────────────────────────────────────┘          │
│                                                 │
│  margin-top: 48px                               │
│  ─────────────────────────────────────────────  │
│  margin-top: 24px                               │
│                                                 │
│  ← 上一篇: 文章标题       下一篇: 文章标题 →      │
│  (display: flex, justify-content: space-between,│
│   --text-secondary 14px,                        │
│   悬停: --text-primary,                          │
│   transition: color 0.15s ease)                 │
│                                                 │
│  [页脚]                                          │
└─────────────────────────────────────────────────┘
```

#### 阅读进度条

- 位置：页面最顶部，`position: fixed`，`top: 0`，`left: 0`，`z-index: 50`
- 高度：`2px`
- 背景：`--accent-gradient`
- 宽度：`(scrollY / (documentHeight - viewportHeight)) * 100%`
- 无 transition（直接跟随滚动，避免延迟感）
- 初始隐藏，滚动超过 `100px` 后显示（`opacity 0→1`，`transition: opacity 0.3s`）

#### 目录导航（桌面端，屏幕宽度 > 1200px 时显示）

```
          ┌── 内容区 (672px) ──┐  ┌── 目录 (200px) ──┐
          │                    │  │                    │
          │  [文章正文]         │  │  目录              │
          │                    │  │  (--text-xs 12px,  │
          │                    │  │   --text-tertiary, │
          │                    │  │   uppercase,       │
          │                    │  │   letter-spacing   │
          │                    │  │   0.05em,          │
          │                    │  │   margin-bottom    │
          │                    │  │   12px)            │
          │                    │  │                    │
          │                    │  │  · 章节标题一       │
          │                    │  │  · 章节标题二 ←活跃 │
          │                    │  │  · 章节标题三       │
          │                    │  │                    │
          │                    │  │  (每项:            │
          │                    │  │   12px, 400,       │
          │                    │  │   padding: 4px 0,  │
          │                    │  │   默认:             │
          │                    │  │   --text-quaternary│
          │                    │  │   活跃:             │
          │                    │  │   --text-primary,  │
          │                    │  │   transition:      │
          │                    │  │   color 0.15s)     │
          └────────────────────┘  └────────────────────┘
```

- 位置：`position: sticky`，`top: 100px`
- 距内容区左边距：`80px`
- 活跃章节检测：`IntersectionObserver`，`rootMargin: '-100px 0px -66%'`
- < 1200px 时完全隐藏

---

### 5.5 项目页（/projects）

```
┌─────────────────────────────────────────────────┐
│  [导航栏]                                        │
│                                                 │
│  margin-top: 120px                              │
│                                                 │
│  Projects                                       │
│  (--text-h1 30px, --text-primary, 600)          │
│                                                 │
│  我做过和正在做的一些东西。                         │
│  (--text-body 16px, --text-secondary,           │
│   margin-top: 8px)                              │
│                                                 │
│  margin-top: 48px                               │
│                                                 │
│  ┌─────────────────────────────────────────┐    │
│  │  项目名称                          ↗     │    │
│  │  (--text-body 16px, --text-primary, 500)│    │
│  │                                         │    │
│  │  两到三句话描述项目，说明解决什么问题、     │    │
│  │  用了什么技术、有什么成果。                │    │
│  │  (--text-small 14px, --text-secondary,  │    │
│  │   margin-top: 8px, line-height: 1.6)    │    │
│  │                                         │    │
│  │  [React] [TypeScript] [Astro]           │    │
│  │  (标签: --text-xs 12px,                 │    │
│  │   background: --accent-subtle,          │    │
│  │   color: --accent,                      │    │
│  │   padding: 2px 8px,                     │    │
│  │   border-radius: 4px,                   │    │
│  │   margin-top: 12px, 间距 6px)           │    │
│  └─────────────────────────────────────────┘    │
│  间距: 16px                                      │
│  ┌─────────────────────────────────────────┐    │
│  │  （下一个项目卡片，同上结构）              │    │
│  └─────────────────────────────────────────┘    │
│  间距: 16px                                      │
│  ┌─────────────────────────────────────────┐    │
│  │  ...                                    │    │
│  └─────────────────────────────────────────┘    │
│                                                 │
│  [页脚]                                          │
└─────────────────────────────────────────────────┘
```

- 项目卡片比首页版本更详细，增加描述文字和技术标签
- 卡片样式：与首页项目卡片一致（`--bg-surface`，`--border-subtle`，`border-radius: 12px`，`padding: 24px`）
- 卡片间距：`16px`（比首页略大，因为卡片内容更多）
- 悬停效果：同首页项目卡片

---

### 5.6 关于页（/about）

**参考：paco.me 的 Now 区块 + Brittany Chiang 的时间线**

```
┌─────────────────────────────────────────────────┐
│  [导航栏]                                        │
│                                                 │
│  margin-top: 120px                              │
│                                                 │
│  About                                          │
│  (--text-h1 30px, --text-primary, 600)          │
│                                                 │
│  margin-top: 32px                               │
│                                                 │
│  [第一段：个人介绍，说明是谁、做什么、              │
│   关注什么领域。自然、真诚的语气。]                  │
│  (--text-body 16px, --text-primary,             │
│   line-height: 1.75)                            │
│                                                 │
│  [第二段：更多背景，比如技术理念、                   │
│   对开源的态度、工作哲学等。]                       │
│                                                 │
│  [第三段：工作之外的兴趣爱好。]                     │
│                                                 │
│  段落间距: margin-bottom: 24px                    │
│                                                 │
│  margin-top: 64px                               │
│  ─────────────────────────────────────────────  │
│  margin-bottom: 32px                            │
│                                                 │
│  experience                                     │
│  (区块标题样式)                                   │
│                                                 │
│  ┌─────────────────────────────────────────┐    │
│  │  2024 — now       职位 @ 公司名          │    │
│  │  (年份: --text-tertiary, 14px, 400,     │    │
│  │   宽度固定 140px)                        │    │
│  │  (角色: --text-primary, 16px, 400)      │    │
│  ├─────────────────────────────────────────┤    │
│  │  2022 — 2024      职位 @ 公司名          │    │
│  ├─────────────────────────────────────────┤    │
│  │  2020 — 2022      职位 @ 公司名          │    │
│  ├─────────────────────────────────────────┤    │
│  │  2018 — 2020      职位 @ 公司名          │    │
│  └─────────────────────────────────────────┘    │
│                                                 │
│  每行布局:                                       │
│  display: flex; align-items: baseline            │
│  padding: 12px 0                                │
│  border-bottom: 1px solid --border-subtle        │
│  (最后一行无 border)                              │
│                                                 │
│  margin-top: 64px                               │
│  ─────────────────────────────────────────────  │
│  margin-bottom: 32px                            │
│                                                 │
│  connect                                        │
│  (区块标题样式)                                   │
│                                                 │
│  Email        hello@example.com                 │
│  GitHub       github.com/username               │
│  Twitter      twitter.com/username              │
│                                                 │
│  (标签: --text-tertiary, 14px, 宽度 100px       │
│   链接: --text-secondary, 14px,                 │
│   悬停: --accent,                               │
│   transition: color 0.15s ease                  │
│   每行 padding: 8px 0)                          │
│                                                 │
│  [页脚]                                          │
└─────────────────────────────────────────────────┘
```

- 时间线用简单的文字排列，不用复杂的图形
- 年份和角色在同一行，年份左对齐固定宽度 `140px`，角色紧随其后
- 移动端时间线：年份和角色换行，年份在上（`--text-tertiary`），角色在下（`--text-primary`）

---

## 六、交互规范

### 6.1 全局过渡参数

| 属性 | 时长 | 缓动函数 | 用途 |
|------|------|----------|------|
| `color` | `150ms` | `ease` | 文字颜色变化 |
| `background` | `150ms` | `ease` | 背景色变化 |
| `border-color` | `200ms` | `ease` | 边框色变化 |
| `transform` | `200ms` | `cubic-bezier(0.33, 1, 0.68, 1)` | 位移、缩放 |
| `opacity` | `200ms` | `ease` | 淡入淡出 |
| `box-shadow` | `200ms` | `ease` | 阴影变化 |

### 6.2 链接交互

**参考：paco.me 的下划线动画**

- 默认态：`text-decoration: none`，颜色 `--accent`
- 悬停态：底部出现下划线
  - `text-decoration: underline`
  - `text-underline-offset: 4px`
  - `text-decoration-thickness: 1px`
  - `text-decoration-color` 从 `transparent` 过渡到 `--accent`
  - `transition: text-decoration-color 0.15s ease`

### 6.3 文章列表行悬停

**参考：leerob.com 的列表悬停效果**

- 默认态：无背景，`padding: 16px 0`
- 悬停态：
  - `background: --bg-surface`
  - `border-radius: 8px`
  - 扩展点击区域：`padding: 16px`，`margin: 0 -16px`（负边距）
  - `transition: background 0.15s ease`
- 文章标题颜色不变（保持克制）
- 整行可点击（`<a>` 包裹整行）

### 6.4 项目卡片悬停

**参考：paco.me 的项目卡片**

- 默认态：
  - `border: 1px solid --border-subtle`
  - `background: --bg-surface`
- 悬停态：
  - `border-color: --border-hover`
  - `background: --bg-elevated`
  - 可选：`translateY(-1px)`（极微妙的上浮，参考 joshwcomeau.com）
  - 外链图标 `↗` 颜色从 `--text-tertiary` 变为 `--text-secondary`
- 过渡：`transition: all 0.2s ease`

### 6.5 导航链接交互

- 默认态：`--text-secondary`，`14px`
- 悬停态：`--text-primary`
- 当前页面：`--text-primary`
- 过渡：`transition: color 0.2s ease`
- 不加下划线（导航区域保持极简）

### 6.6 页面入场动画（Framer Motion）

**参考：paco.me 的页面进入效果 — 极其克制的入场**

```javascript
// 页面容器动画
const pageVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: 0.4,
    ease: [0.33, 1, 0.68, 1]  // ease-out-cubic
  }
}

// 子元素依次入场
const containerVariants = {
  animate: {
    transition: {
      staggerChildren: 0.06
    }
  }
}

// 每个子元素
const itemVariants = {
  initial: { opacity: 0, y: 8 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.33, 1, 0.68, 1]
    }
  }
}
```

关键点：
- 位移量只有 `8px`，非常克制（不是 20-30px 的大幅滑入）
- 缓动用 ease-out-cubic，快速到位，不拖沓
- stagger 间隔 `60ms`，节奏快但不突兀
- 只对首屏可见元素做入场动画，滚动区域的元素不做

### 6.7 页面过渡（View Transitions API）

- 使用 Astro 的 `<ViewTransitions />` 组件
- 页面切换效果：
  - 旧页面：`opacity: 1 → 0`，`duration: 150ms`
  - 新页面：`opacity: 0 → 1`，`duration: 200ms`
- 不做复杂的元素变形过渡（参考 paco.me 的克制哲学）
- 导航栏保持不动（`transition:name: navbar; transition:persist`）

### 6.8 暗色/亮色主题切换

- 触发元素：导航栏右侧，太阳/月亮图标，`16px`，`--text-secondary`
- 悬停：`--text-primary`
- 切换机制：点击后切换 `<html>` 上的 `data-theme` 属性（`dark` / `light`）
- 过渡：全局在 `html` 上加 `transition: background 0.3s ease, color 0.3s ease`
- 图标切换带旋转动画：`transform: rotate(90deg)`，`transition: transform 0.3s ease`
- 默认值：跟随系统 `prefers-color-scheme`，用户手动切换后记入 `localStorage`

### 6.9 社交链接图标悬停

- 默认态：`--text-tertiary`
- 悬停态：`--text-secondary`
- 过渡：`transition: color 0.15s ease`
- 不做缩放、旋转等效果（保持克制）

### 6.10 代码块交互

- 右上角复制按钮：
  - 默认态：`opacity: 0`（隐藏）
  - 代码块悬停时：`opacity: 1`
  - 图标：复制图标，`14px`，`--text-tertiary`
  - 点击后：图标变为勾 ✓，颜色变 `--accent`，`1.5s` 后恢复
  - 过渡：`transition: opacity 0.15s ease`

### 6.11 明确不做的交互

以下效果与本站的极简克制风格冲突，明确排除：

- ❌ 磁性光标（过度设计）
- ❌ 视差滚动（分散阅读注意力）
- ❌ 3D 效果（不必要的复杂度）
- ❌ 打字机效果（已经被用烂了）
- ❌ 加载骨架屏/Loading 动画（Astro 静态页面秒开，不需要）
- ❌ 鼠标跟随效果（与内容无关）
- ❌ 滚动驱动的元素入场动画（如 AOS/ScrollReveal，会打断阅读流）
- ❌ 粒子背景 / Canvas 背景（干扰阅读）

---

## 七、对标案例参考点汇总

| 设计元素 | 对标案例 | 具体参考点 |
|----------|----------|-----------|
| 整体信息架构 | paco.me | 首页分区结构：简介 → Now → Writing → Projects |
| 页面底色 `#0A0A0A` | leerob.com | 纯黑底，不是深灰，创造深邃感 |
| 灰度文字系统 | paco.me + leerob.com | 4 层灰度创造信息层级 |
| 文章列表样式 | paco.me | 标题左 + 日期右，纯文字行，无卡片无摘要 |
| 列表行悬停效果 | leerob.com | 整行背景变化 + 负边距扩展 |
| 项目卡片 | paco.me | 边框 + 微妙悬停，不用阴影 |
| 强调色渐变 | joshwcomeau.com | 靛蓝→紫渐变用于进度条和装饰 |
| 区块标题样式 | paco.me | 全小写、小号、`--text-tertiary`、letter-spacing |
| 页面入场动画 | paco.me | 极小位移 8px + stagger 子元素 |
| 阅读进度条 | joshwcomeau.com | 顶部 2px 渐变进度条 |
| 代码块样式 | joshwcomeau.com | 深底 + 细边框 + 圆角 + 复制按钮 |
| 文章排版 | joshwcomeau.com | 行高 1.75 + 段间距 24px + 标题间距分层 |
| 关于页时间线 | Brittany Chiang | 简洁的年份 + 角色文字排列 |
| 动态元素（Now） | leerob.com + paco.me | 正在听的音乐、当前状态 |
| 导航栏 | paco.me | 名字左 + 链接右，sticky + backdrop blur |
| 暗色模式实现 | leerob.com | CSS 变量 + data-theme 属性切换 |
| 内容宽度 672px | paco.me + leerob.com | 最佳中文/英文阅读行宽 |

---

## 八、性能与 SEO 要求

### 8.1 性能

- Lighthouse Performance 分数：≥ 95
- 首屏加载：< 1s（Astro 静态输出，零 JS 默认）
- 字体加载：
  - Inter：使用 Variable Font，子集化（仅 latin + latin-ext）
  - Noto Sans SC：子集化为常用 3000 字 + 按需加载其余字符
  - JetBrains Mono：仅加载 400 字重
  - 全部使用 `font-display: swap`
- 图片：Astro Image 自动优化（WebP/AVIF + 响应式 srcset + lazy loading）
- CSS：Tailwind purge 无用样式，最终 CSS < 15KB gzipped

### 8.2 SEO

- 每个页面：独立的 `<title>` 和 `<meta description>`
- Open Graph 图片：自动生成（使用 `@vercel/og` 或 Satori）
- 自动生成 `sitemap.xml`
- 自动生成 RSS feed（`/feed.xml`）
- 语义化 HTML：`<article>`、`<nav>`、`<main>`、`<header>`、`<footer>`
- 结构化数据：文章页添加 `BlogPosting` JSON-LD

### 8.3 可访问性

- 颜色对比度：所有文字与背景的对比度 ≥ 4.5:1（WCAG AA）
- 键盘导航：所有交互元素可 Tab 聚焦，`focus-visible` 样式为 `outline: 2px solid --accent`，`outline-offset: 2px`
- 语义化标签：正确使用 heading 层级（h1 → h2 → h3）
- 图片 alt 文本：所有图片必须有描述性 alt
- 跳过导航链接：隐藏的 "Skip to content" 链接

---

## 九、验收标准（DoD）

### 9.1 交付物

| 交付物 | 说明 |
|--------|------|
| Git 仓库 | Astro 5 项目，包含完整源码 |
| 线上部署 | Vercel 部署，可访问的 URL |
| 示例内容 | 3 篇 MDX 示例文章（含代码块、图片、引用等元素） |

### 9.2 页面完成标准

| 页面 | 验收项 |
|------|--------|
| 首页 | Hero + Now + Writing(5篇) + Projects(3-5个) + 页脚 |
| 博客列表 | 标题 + 描述 + 标签筛选 + 文章列表 |
| 文章详情 | 进度条 + 标题 + 日期 + 正文排版 + 代码块 + 目录 + 上下篇 |
| 项目页 | 标题 + 描述 + 项目卡片(含技术标签) |
| 关于页 | 介绍文字 + 经历时间线 + 联系方式 |

### 9.3 质量标准

| 维度 | 标准 |
|------|------|
| Lighthouse Performance | ≥ 95 |
| Lighthouse Accessibility | ≥ 90 |
| Lighthouse Best Practices | ≥ 95 |
| Lighthouse SEO | ≥ 95 |
| 配色系统 | 100% 使用 CSS 变量，零硬编码色值 |
| 字体系统 | 严格按照规范的字号/字重/行高 |
| 交互动效 | 所有参数与本文档一致 |
| 移动端 | 375px 宽度完整适配，无水平滚动 |
| 主题切换 | 暗色/亮色双主题可切换，无闪烁 |
| 代码块 | 语法高亮 + 复制按钮 + 行号（可选） |

### 9.4 验收流程

1. **桌面端走查**（1440px）：逐页检查布局、配色、字体、间距
2. **移动端走查**（375px）：逐页检查响应式适配
3. **交互验收**：逐项对照第六章交互规范
4. **Lighthouse 跑分**：四项指标达标
5. **主题切换测试**：暗色↔亮色切换，检查所有页面过渡顺畅
6. **内容填充**：3 篇示例文章，包含 h2/h3 标题、段落、代码块、引用、图片、链接等元素

---

## 十、风险点与应对

| 风险 | 影响 | 应对方案 |
|------|------|----------|
| Noto Sans SC 字体包过大（完整版 ~15MB） | 首屏加载慢 | 使用 Google Fonts 的子集化 API 或手动子集化为常用 3000 字 |
| View Transitions API 与 React Islands 兼容性 | 页面过渡可能出错 | 使用 Astro 原生 `<ViewTransitions />`，避免在 React Island 内使用 |
| IntersectionObserver 目录导航精度 | 滚动监听可能跳跃 | 调整 `rootMargin` 和 `threshold` 参数，多测试长文章 |
| 亮色模式切换闪烁（FOUC） | 刷新页面时短暂闪黑/闪白 | 在 `<head>` 中内联一段 JS 读取 `localStorage` 并设置 `data-theme` |
| 中英文混排行高不一致 | 排版不整齐 | 统一使用 `line-height: 1.75`，中文字体的 `ascent-override` 和 `descent-override` 调整 |

---

## 十一、推荐 Executor 子型

**Engineering**（主体搭建 + 交互实现 + 部署）

可选辅助：**Content**（示例文章撰写 + 文案润色）

---

*本文档为 Project-003 博客网站的完整设计规范 v2 版本，所有参数已具体到可直接写代码的程度。*
