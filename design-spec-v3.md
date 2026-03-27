# Project-003 博客网站 — 设计规范 v3

> 对标：Josh W. Comeau (joshwcomeau.com)
> 风格关键词：深色底 + 渐变强调色 + 交互精致 + 温暖有趣 + 专业扎实
> 版本：v3 | 日期：2026-03-17

---

## 一、Josh W. Comeau 网站风格深度分析

### 1.1 核心设计特征

| 特征 | 具体表现 |
|------|----------|
| **深色背景** | 不是纯黑，是深紫蓝调性的暗色 `#1a1a2e` 或类似 |
| **渐变强调** | 靛蓝 → 紫色 → 粉色渐变贯穿全站，用于按钮、进度条、装饰 |
| **交互丰富** | 大量微交互：悬停效果、入场动画、粒子效果、SVG 动画 |
| **字体有个性** | 标题用定制字体（手写感或独特造型），正文用现代无衬线 |
| **温暖有趣** | 不是冷冰冰的科技感，而是"技术 + 人文"的温度 |
| **专业扎实** | 作为前端教程博主，网站本身就是最好的作品集 |
| **卡片设计** | 半透明深色背景 + 微妙边框 + 悬停时上浮 + 阴影变化 |
| **代码块** | 深底 + 语法高亮 + 圆角 + 复制按钮 |

### 1.2 与 paco.me 的关键区别

| 维度 | paco.me | joshwcomeau.com |
|------|---------|-----------------|
| 整体感觉 | 冷静克制、极简主义 | 温暖有趣、精致丰富 |
| 配色 | 纯黑 + 微妙强调 | 深紫蓝底 + 渐变强调色 |
| 动效 | 几乎不可见 | 明显但不过度 |
| 卡片 | 无背景/细边框 | 半透明背景 + 悬停上浮 |
| 字体 | 单一无衬线 | 标题有个性 + 正文无衬线 |
| 交互 | 最小化 | 丰富有趣 |
| 适合人群 | 喜欢极简、冷静风格 | 喜欢有趣、温暖、精致风格 |

---

## 二、技术栈

| 层 | 选型 | 说明 |
|---|------|------|
| 框架 | Astro 5 + React Islands | 静态为主，交互部分按需水合 |
| 样式 | Tailwind CSS 4 + CSS 自定义属性 | 渐变系统、动画系统全部用变量管理 |
| 动效 | Framer Motion + CSS transitions | FM 用于复杂动画，CSS 用于简单过渡 |
| 内容 | MDX | 支持在文章中嵌入交互组件 |
| 部署 | Vercel | 边缘渲染 + 自动 CDN |
| 字体 | Inter + 定制标题字体（可选） | Inter 作为正文，标题可用更有个性的字体 |

---

## 三、完整配色系统

### 3.1 背景层级

| Token | 色值 | 用途 |
|-------|------|------|
| `--bg-root` | `#1a1a2e` | 页面底色（深紫蓝调性，不是纯黑） |
| `--bg-surface` | `#16213e` | 卡片、区块背景（比底色稍深一点） |
| `--bg-elevated` | `#1f1f3a` | 悬停态卡片、弹出层 |
| `--bg-overlay` | `rgba(255, 255, 255, 0.03)` | 半透明叠加层 |

### 3.2 文字层级

| Token | 色值 | 用途 |
|-------|------|------|
| `--text-primary` | `#ffffff` | 标题、重要信息（纯白） |
| `--text-secondary` | `#b4b4c7` | 正文、辅助说明（带紫调的灰） |
| `--text-tertiary` | `#6b6b80` | 日期、标签、弱信息 |
| `--text-muted` | `#4a4a5e` | 占位符、禁用态 |

### 3.3 强调色系统（核心）

**渐变强调是 Josh Comeau 风格的灵魂**

| Token | 色值 | 用途 |
|-------|------|------|
| `--accent-purple` | `#a855f7` | 主强调色（紫色） |
| `--accent-pink` | `#ec4899` | 次强调色（粉色） |
| `--accent-blue` | `#6366f1` | 第三强调色（靛蓝） |
| `--accent-gradient` | `linear-gradient(135deg, #6366f1, #a855f7, #ec4899)` | 渐变（靛蓝 → 紫 → 粉） |
| `--accent-gradient-subtle` | `linear-gradient(135deg, rgba(99,102,241,0.2), rgba(168,85,247,0.2))` | 柔和渐变背景 |

### 3.4 卡片与边框

| Token | 色值 | 用途 |
|-------|------|------|
| `--card-bg` | `rgba(255, 255, 255, 0.03)` | 卡片背景（半透明） |
| `--card-border` | `rgba(255, 255, 255, 0.08)` | 卡片边框 |
| `--card-hover-border` | `rgba(168, 85, 247, 0.3)` | 悬停时边框（带紫色） |
| `--card-shadow` | `0 4px 24px rgba(0, 0, 0, 0.4)` | 卡片阴影 |
| `--card-hover-shadow` | `0 8px 32px rgba(168, 85, 247, 0.15)` | 悬停时阴影（带紫色光晕） |

### 3.5 代码块

| Token | 色值 | 用途 |
|-------|------|------|
| `--code-bg` | `#0d0d1a` | 代码块背景（比页面底色更深） |
| `--code-border` | `rgba(255, 255, 255, 0.06)` | 代码块边框 |

---

## 四、完整字体系统

### 4.1 字体族

- **西文正文**：`Inter`（Variable Font，400-600）
- **中文正文**：`"Noto Sans SC"`（400/500/600）
- **标题字体**：可用 Inter Semibold，或选择更有个性的字体（如 `Outfit` / `Space Grotesk`）
- **代码字体**：`"JetBrains Mono"`（400）
- **回退**：`system-ui, -apple-system, sans-serif`

### 4.2 字号规范

| Token | 字号 | 字重 | 行高 | 用途 |
|-------|------|------|------|------|
| `--text-hero` | `clamp(40px, 6vw, 56px)` | 700 | 1.1 | 首页主标题（比 v2 更大更醒目） |
| `--text-h1` | `36px` | 700 | 1.2 | 文章标题 |
| `--text-h2` | `28px` | 600 | 1.3 | 文章二级标题 |
| `--text-h3` | `22px` | 600 | 1.4 | 文章三级标题 |
| `--text-body` | `17px` | 400 | 1.75 | 正文（比 v2 稍大，更舒适） |
| `--text-small` | `15px` | 400 | 1.6 | 日期、标签 |
| `--text-xs` | `13px` | 500 | 1.5 | 徽章、极小标注 |
| `--text-code` | `15px` | 400 | 1.6 | 行内代码、代码块 |

### 4.3 字重使用规则

- `400`（Regular）：正文
- `500`（Medium）：标签、小标题
- `600`（Semibold）：二级标题、卡片标题
- `700`（Bold）：页面标题、Hero 标题

**与 v2 的区别**：字重使用更"大胆"，标题用 700 而非 600，Hero 更大更醒目。

---

## 五、全局布局

### 5.1 内容区域

- 内容最大宽度：`720px`（比 v2 稍宽，Josh Comeau 风格内容区偏宽）
- 页面左右 padding：`24px`（移动端）/ `32px`（桌面端）
- 区块间距：`80px`（Section 之间）/ `40px`（Section 内部）
- 导航栏高度：`72px`

### 5.2 响应式断点

| 断点 | 宽度 | 说明 |
|------|------|------|
| mobile | `< 640px` | 单列，全宽 |
| tablet | `640px - 1024px` | 居中内容区 |
| desktop | `> 1024px` | 居中内容区 + 侧边目录（文章页） |
| wide | `> 1280px` | 文章页显示右侧固定目录导航 |

---

## 六、页面线框设计

### 6.1 导航栏

```
┌─────────────────────────────────────────────────────┐
│  名字/Logo                    Blog  Projects  About │
│  (带渐变色的 Logo 或名字)      (14px, --text-secondary)│
└─────────────────────────────────────────────────────┘
```

- 位置：页面顶部，`position: sticky`，`top: 0`
- 高度：`72px`
- 背景：`--bg-root` + `backdrop-filter: blur(16px)` + `background: rgba(26,26,46,0.85)`
- 底部边框：`1px solid rgba(255,255,255,0.05)`
- 左侧：名字或 Logo，**可以用渐变色** `--accent-gradient`，`font-weight: 700`，`18px`
- 右侧：导航链接，`--text-secondary`，`14px`，`font-weight: 500`
- 导航链接悬停：颜色过渡到 `--text-primary`
- 当前页面：链接颜色为 `--accent-purple`

### 6.2 首页

#### Hero 区域

```
┌─────────────────────────────────────────────────────┐
│                                                     │
│  Hey, I'm [名字]. 👋                                │
│  (--text-hero, --text-primary, font-weight: 700,   │
│   可选：名字部分用 --accent-gradient 文字渐变)        │
│                                                     │
│  前端工程师，热爱构建优雅、有趣、交互丰富的           │
│  用户界面。专注于 React、TypeScript、动画和          │
│  现代 Web 技术。                                     │
│  (--text-body, --text-secondary, max-width: 540px) │
│                                                     │
│  ┌─────────┐  ┌──────────┐  ┌───────┐              │
│  │ GitHub  │  │ Twitter  │  │ Email │              │
│  └─────────┘  └──────────┘  └───────┘              │
│  (按钮样式，不是纯文字链接)                          │
│                                                     │
└─────────────────────────────────────────────────────┘
```

- 距顶部导航：`120px`
- Hero 区域整体高度：`360px`（比 v2 更高，更有冲击力）
- 名字可以用渐变文字：`background: --accent-gradient; -webkit-background-clip: text; -webkit-text-fill-color: transparent`
- 社交链接用**按钮样式**（不是纯文字）：
  - `padding: 10px 20px`
  - `border: 1px solid --card-border`
  - `border-radius: 8px`
  - `background: --card-bg`
  - 悬停：`border-color: --card-hover-border`，`background: --bg-elevated`，`transform: translateY(-2px)`

#### Articles 区域

```
┌─────────────────────────────────────────────────────┐
│  Latest Articles                                    │
│  (--text-h2 28px, --text-primary, 600)             │
│                                                     │
│  ┌─────────────────────────────────────────────┐    │
│  │  文章标题                                     │    │
│  │  (20px, --text-primary, 600)                │    │
│  │                                             │    │
│  │  文章摘要，两到三行，说明这篇文章讲什么...      │    │
│  │  (--text-small, --text-secondary)           │    │
│  │                                             │    │
│  │  2026年3月17日 · 8 min read                  │    │
│  │  (--text-xs, --text-tertiary)               │    │
│  └─────────────────────────────────────────────┘    │
│  卡片间距: 20px                                      │
│  ┌─────────────────────────────────────────────┐    │
│  │  （下一篇文章卡片）                           │    │
│  └─────────────────────────────────────────────┘    │
│                                                     │
│  View all articles →                                │
│  (--accent-purple, 15px, 悬停渐变效果)              │
└─────────────────────────────────────────────────────┘
```

**卡片设计（Josh Comeau 风格核心）：**

- 卡片背景：`--card-bg`（半透明）
- 卡片边框：`1px solid --card-border`
- 圆角：`16px`
- 内边距：`24px`
- 悬停效果：
  - `transform: translateY(-4px)`（明显上浮）
  - `border-color: --card-hover-border`（边框带紫色）
  - `box-shadow: --card-hover-shadow`（紫色光晕阴影）
  - `transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1)`
- 显示 4-5 篇最新文章

#### Featured Projects 区域

```
┌─────────────────────────────────────────────────────┐
│  Featured Projects                                  │
│  (标题样式同上)                                      │
│                                                     │
│  ┌───────────────────┐  ┌───────────────────┐      │
│  │  项目名称     ↗    │  │  项目名称     ↗    │      │
│  │  (18px, 600)      │  │                  │      │
│  │                   │  │                  │      │
│  │  项目描述...       │  │  项目描述...      │      │
│  │  (15px, secondary)│  │                  │      │
│  │                   │  │                  │      │
│  │  [React] [TS]     │  │  [Rust] [CLI]    │      │
│  └───────────────────┘  └───────────────────┘      │
│  两列网格，间距 20px                                 │
│                                                     │
│  View all projects →                                │
└─────────────────────────────────────────────────────┘
```

- 两列网格布局（移动端单列）
- 卡片样式同文章卡片
- 右上角外链图标 `↗`：`--text-tertiary`，悬停变 `--accent-purple`
- 技术标签：`12px`，`--accent-purple`，`background: --accent-gradient-subtle`，`padding: 4px 12px`，`border-radius: 9999px`

#### 页脚

```
┌─────────────────────────────────────────────────────┐
│  ─────────────────────────────────────────────────  │
│                                                     │
│  © 2026 名字. Built with ❤️ using Astro.            │
│  (居中, --text-tertiary, 14px)                      │
│                                                     │
│  找到我：GitHub · Twitter · Email                   │
│  (小图标 + 文字, --text-secondary, 悬停变 --accent)  │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### 6.3 博客列表页（/blog）

```
┌─────────────────────────────────────────────────────┐
│  [导航栏]                                            │
│                                                     │
│  margin-top: 100px                                  │
│                                                     │
│  Blog                                               │
│  (--text-h1, --text-primary, 700)                   │
│                                                     │
│  关于代码、设计和 Web 开发的思考与探索。              │
│  (--text-body, --text-secondary, margin-top: 12px) │
│                                                     │
│  margin-top: 48px                                   │
│                                                     │
│  ┌─────────────────────────────────────────────┐    │
│  │  文章卡片（同首页样式）                        │    │
│  └─────────────────────────────────────────────┘    │
│  间距: 20px                                          │
│  ┌─────────────────────────────────────────────┐    │
│  │  ...                                         │    │
│  └─────────────────────────────────────────────┘    │
│                                                     │
│  [分页或 Load More 按钮]                             │
└─────────────────────────────────────────────────────┘
```

- 不用标签筛选（保持简洁）
- 文章数量超过 10 篇时底部加 "Load more" 按钮
- 按钮样式：`border: 1px solid --card-border`，`padding: 12px 32px`，`border-radius: 8px`，悬停时边框变紫色

### 6.4 文章详情页

```
┌─────────────────────────────────────────────────────┐
│  [阅读进度条 - 2px, --accent-gradient]              │
│  [导航栏]                                            │
│                                                     │
│  margin-top: 100px                                  │
│                                                     │
│  文章标题                                            │
│  (--text-h1 36px, --text-primary, 700,             │
│   line-height: 1.2)                                 │
│                                                     │
│  2026年3月17日 · 8 min read · [技术] [CSS]          │
│  (--text-small, --text-tertiary, margin-top: 16px) │
│                                                     │
│  ─────────────────────────────────── (32px 间距)    │
│                                                     │
│  正文内容                                            │
│  (--text-body 17px, --text-primary,                │
│   line-height: 1.8, max-width: 720px)              │
│                                                     │
│  段落间距: margin-bottom: 28px                       │
│  H2: 28px/600, margin-top: 56px, mb: 20px          │
│  H3: 22px/600, margin-top: 40px, mb: 16px          │
│                                                     │
│  > 引用块                                            │
│  (border-left: 3px solid --accent-purple,          │
│   padding-left: 20px, --text-secondary,            │
│   background: --card-bg, padding: 16px 20px,       │
│   border-radius: 0 8px 8px 0)                       │
│                                                     │
│  代码块（重点）                                       │
│  (background: --code-bg,                           │
│   border: 1px solid --code-border,                 │
│   border-radius: 12px, padding: 24px,              │
│   font: JetBrains Mono 15px/1.7,                   │
│   margin: 32px 0,                                  │
│   语法高亮: 使用 Shiki 或 Prism，                   │
│   右上角复制按钮: 悬停时出现)                        │
│                                                     │
│  行内代码 `code`                                     │
│  (background: --accent-gradient-subtle,            │
│   padding: 3px 8px, border-radius: 6px,            │
│   font: JetBrains Mono 15px,                       │
│   color: --accent-purple)                          │
│                                                     │
│  图片: border-radius: 12px, margin: 40px 0         │
│  图片说明: 14px, --text-tertiary, 居中, italic      │
│                                                     │
│  ─────────────────────────────────── (56px 间距)    │
│                                                     │
│  ← 上一篇: xxx              下一篇: xxx →           │
│  (卡片样式，不是纯文字，悬停上浮效果)                 │
│                                                     │
└─────────────────────────────────────────────────────┘
```

**代码块语法高亮配色建议（One Dark Pro 风格）：**

```css
/* 关键字 */ color: #c678dd;
/* 字符串 */ color: #98c379;
/* 函数 */ color: #61afef;
/* 数字 */ color: #d19a66;
/* 注释 */ color: #5c6370;
/* 变量 */ color: #e06c75;
```

### 6.5 项目页（/projects）

```
┌─────────────────────────────────────────────────────┐
│  [导航栏]                                            │
│  margin-top: 100px                                  │
│                                                     │
│  Projects                                           │
│  (--text-h1)                                        │
│                                                     │
│  我构建的一些有趣的东西。                             │
│  (--text-body, --text-secondary)                    │
│                                                     │
│  margin-top: 48px                                   │
│                                                     │
│  ┌─────────────────────┐  ┌─────────────────────┐  │
│  │  项目名称       ↗    │  │  项目名称       ↗    │  │
│  │  (20px, 600)        │  │                    │  │
│  │                     │  │                    │  │
│  │  两到三句话描述      │  │                    │  │
│  │  项目...             │  │                    │  │
│  │                     │  │                    │  │
│  │  [React] [TypeScript]│  │                    │  │
│  └─────────────────────┘  └─────────────────────┘  │
│  两列网格，间距 24px                                 │
│                                                     │
│  ┌─────────────────────┐  ┌─────────────────────┐  │
│  │  ...                 │  │                    │  │
│  └─────────────────────┘  └─────────────────────┘  │
└─────────────────────────────────────────────────────┘
```

- 卡片样式与首页一致
- 卡片悬停效果要明显（上浮 + 紫色光晕）
- 外链图标要醒目

### 6.6 关于页（/about）

```
┌─────────────────────────────────────────────────────┐
│  [导航栏]                                            │
│  margin-top: 100px                                  │
│                                                     │
│  About                                              │
│  (--text-h1)                                        │
│                                                     │
│  ┌─────────────────────────────────────────────┐    │
│  │  个人照片（可选）                              │    │
│  │  (圆形，160px，border: 3px solid --accent)   │    │
│  └─────────────────────────────────────────────┘    │
│                                                     │
│  [2-3 段个人介绍，自然真诚的语气]                      │
│  (--text-body, --text-primary, line-height: 1.8)   │
│                                                     │
│  ─────────────────────────────────── (64px 间距)    │
│                                                     │
│  Experience                                         │
│  (区块标题)                                          │
│                                                     │
│  ┌─────────────────────────────────────────────┐    │
│  │  2024 — Present                              │    │
│  │  高级前端工程师 @ 公司名称                     │    │
│  │  (12px, --text-tertiary / 18px, 600, primary)│   │
│  │                                             │    │
│  │  负责核心产品的前端架构设计...                 │    │
│  │  (15px, --text-secondary)                   │    │
│  └─────────────────────────────────────────────┘    │
│  卡片间距: 16px                                      │
│  ┌─────────────────────────────────────────────┐    │
│  │  ...                                         │    │
│  └─────────────────────────────────────────────┘    │
│                                                     │
│  ─────────────────────────────────── (64px 间距)    │
│                                                     │
│  Connect                                            │
│                                                     │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐          │
│  │ GitHub   │  │ Twitter  │  │ Email    │          │
│  └──────────┘  └──────────┘  └──────────┘          │
│  (按钮样式，同 Hero 区域)                            │
│                                                     │
└─────────────────────────────────────────────────────┘
```

- 经历用卡片展示，每段经历一个卡片
- 卡片背景：`--card-bg`
- 卡片边框：`1px solid --card-border`
- 悬停：边框变紫色（但不上浮，保持稳重）

---

## 七、交互规范

### 7.1 全局过渡参数

| 属性 | 时长 | 缓动 | 用途 |
|------|------|------|------|
| `color` | `200ms` | `ease` | 文字颜色变化 |
| `background` | `200ms` | `ease` | 背景色变化 |
| `border-color` | `250ms` | `ease` | 边框色变化 |
| `transform` | `300ms` | `cubic-bezier(0.4, 0, 0.2, 1)` | 位移、缩放 |
| `opacity` | `200ms` | `ease` | 淡入淡出 |
| `box-shadow` | `300ms` | `ease` | 阴影变化 |

### 7.2 卡片悬停效果（核心）

```css
.card {
  background: var(--card-bg);
  border: 1px solid var(--card-border);
  border-radius: 16px;
  padding: 24px;
  transition: 
    transform 300ms cubic-bezier(0.4, 0, 0.2, 1),
    border-color 250ms ease,
    box-shadow 300ms ease;
}

.card:hover {
  transform: translateY(-4px);
  border-color: var(--card-hover-border);
  box-shadow: var(--card-hover-shadow);
}
```

**关键点**：
- 上浮 `4px`（明显但不过度）
- 边框变紫色（带强调色）
- 阴影带紫色光晕（`rgba(168, 85, 247, 0.15)`）

### 7.3 页面入场动画（Framer Motion）

```javascript
// 页面容器
const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: {
    duration: 0.5,
    ease: [0.25, 0.1, 0.25, 1]
  }
}

// 子元素依次入场（stagger）
const containerVariants = {
  animate: {
    transition: {
      staggerChildren: 0.08
    }
  }
}

// 每个子元素
const itemVariants = {
  initial: { opacity: 0, y: 12 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.25, 0.1, 0.25, 1]
    }
  }
}
```

**与 v2 的区别**：
- 位移量 `12px`（比 v2 的 8px 稍大，但比当前实现的 20px 小很多）
- stagger 间隔 `80ms`（比 v2 的 60ms 稍慢，更有节奏感）
- 缓动用 `[0.25, 0.1, 0.25, 1]`（更自然的 ease-out）

### 7.4 按钮悬停

```css
.btn {
  padding: 10px 20px;
  border: 1px solid var(--card-border);
  border-radius: 8px;
  background: var(--card-bg);
  color: var(--text-primary);
  transition: all 200ms ease;
}

.btn:hover {
  border-color: var(--card-hover-border);
  background: var(--bg-elevated);
  transform: translateY(-2px);
}
```

### 7.5 链接悬停

```css
a {
  color: var(--text-secondary);
  text-decoration: none;
  transition: color 200ms ease;
}

a:hover {
  color: var(--accent-purple);
}
```

**强调链接**（如 "View all →"）：
```css
.accent-link {
  color: var(--accent-purple);
  background: var(--accent-gradient);
  -webkit-background-clip: text;
  background-clip: text;
  transition: all 200ms ease;
}

.accent-link:hover {
  text-shadow: 0 0 20px rgba(168, 85, 247, 0.4);
}
```

### 7.6 阅读进度条

- 位置：`position: fixed`，`top: 0`，`left: 0`，`z-index: 100`
- 高度：`3px`（比 v2 的 2px 更明显）
- 背景：`--accent-gradient`
- 宽度跟随滚动，**无 transition**（直接响应）

### 7.7 代码块复制按钮

```css
.copy-btn {
  position: absolute;
  top: 12px;
  right: 12px;
  padding: 6px 12px;
  border: 1px solid var(--card-border);
  border-radius: 6px;
  background: transparent;
  color: var(--text-tertiary);
  opacity: 0;
  transition: all 200ms ease;
  cursor: pointer;
}

pre:hover .copy-btn {
  opacity: 1;
}

.copy-btn:hover {
  border-color: var(--accent-purple);
  color: var(--accent-purple);
}

.copy-btn.copied {
  color: #22c55e; /* 绿色勾 */
  border-color: #22c55e;
}
```

### 7.8 目录导航（文章详情页，> 1280px）

- 右侧固定，`position: sticky`，`top: 100px`
- 宽度：`220px`
- 标题：`14px`，`--text-tertiary`，`uppercase`，`letter-spacing: 0.08em`
- 每项：`14px`，默认 `--text-muted`，活跃 `--accent-purple`
- 悬停：`--text-secondary`
- 当前章节用 `IntersectionObserver` 检测

---

## 八、对标 Josh Comeau 风格的核心要点

### 8.1 配色

| 要点 | 实现方式 |
|------|----------|
| 深紫蓝底色 | `#1a1a2e` 而非纯黑 |
| 渐变强调色 | 靛蓝 → 紫 → 粉贯穿全站 |
| 半透明卡片 | `rgba(255,255,255,0.03)` |
| 紫色光晕 | 悬停阴影带 `rgba(168,85,247,0.15)` |

### 8.2 交互

| 要点 | 实现方式 |
|------|----------|
| 卡片上浮 | `translateY(-4px)` + 紫色边框 + 紫色光晕 |
| 渐变文字 | 标题/强调链接用 `background-clip: text` |
| 丰富过渡 | 200-300ms，缓动自然 |
| 阅读进度条 | 3px 渐变条 |

### 8.3 排版

| 要点 | 实现方式 |
|------|----------|
| 标题醒目 | Hero 56px/700，H1 36px/700 |
| 正文舒适 | 17px/1.8 |
| 代码突出 | 深底 + 语法高亮 + 圆角 12px |

### 8.4 感觉

| v2 (paco.me) | v3 (joshwcomeau.com) |
|--------------|----------------------|
| 冷静克制 | 温暖有趣 |
| 纯黑底 | 深紫蓝底 |
| 无卡片背景 | 半透明卡片 |
| 微妙动效 | 明显动效 |
| 纯色强调 | 渐变强调 |

---

## 九、验收标准（DoD）

### 9.1 交付物

| 交付物 | 说明 |
|--------|------|
| Git 仓库 | Astro 5 项目完整源码 |
| 线上部署 | Vercel，可访问 URL |
| 示例内容 | 3 篇 MDX 文章（含代码块、图片、引用） |

### 9.2 页面完成标准

| 页面 | 验收项 |
|------|--------|
| 首页 | Hero + Articles(4-5篇卡片) + Projects(2x2网格) + 页脚 |
| 博客列表 | 标题 + 描述 + 文章卡片列表 |
| 文章详情 | 进度条 + 标题日期标签 + 正文 + 代码块 + 上下篇 |
| 项目页 | 标题 + 描述 + 项目卡片(2x2网格) |
| 关于页 | 标题 + 介绍 + Experience卡片 + Connect按钮 |

### 9.3 质量标准

| 维度 | 标准 |
|------|------|
| Lighthouse Performance | ≥ 90 |
| Lighthouse Accessibility | ≥ 90 |
| 配色系统 | 深紫蓝底 + 渐变强调 + 半透明卡片 |
| 卡片悬停 | 上浮 4px + 紫色边框 + 紫色光晕 |
| 代码块 | 深底 + 语法高亮 + 复制按钮 |
| 动效 | 入场动画 + stagger + 自然缓动 |
| 移动端 | 375px 完整适配 |

### 9.4 验收流程

1. 桌面端走查（1440px）：检查配色、卡片效果、渐变使用
2. 移动端走查（375px）：检查响应式
3. 交互验收：卡片悬停效果、入场动画、代码块复制
4. Lighthouse 跑分
5. 对标感觉：整体是否有 Josh Comeau 的温暖有趣感

---

## 十、Executor 交接确认清单

在开始执行前，请确认以下几点：

- [ ] 已阅读完整设计规范
- [ ] 理解 Josh Comeau 风格的核心特征（深紫蓝底 + 渐变强调 + 半透明卡片 + 紫色光晕）
- [ ] 理解卡片悬停效果的三个要素（上浮 + 紫色边框 + 紫色光晕）
- [ ] 理解渐变强调色的使用场景（进度条、标题、强调链接）
- [ ] 有任何疑问会主动提出

---

**Strategist 签字**：本规范已完成，交给 Executor 执行。
**日期**：2026-03-17

完成后请联系 Strategist 进行质量评审。
