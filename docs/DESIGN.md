# CardMind 官网设计规范（DESIGN.md）

> 版本 v1.0 · 2026-12-15 · 适用于 cardmind-site 静态站
> 依据：ui-ux-pro-max 技能检索（Minimalism & Swiss Style；Password Manager 深色调色板；
> Developer Mono 字体配对；Trust & Authority 落地页结构）+ 产品合规约束。
> 本站为纯介绍性质：无任何购买/下载/试用转化入口。

## 1. 设计方向

- **基调**：克制、专业、技术可信感。参考 Linear / Vercel / 1Password 的「安全感 + 专业感」。
- **风格**：Minimalism & Swiss Style——网格化、留白充分、无装饰性渐变堆砌、无 emoji 图标（一律内联 SVG）。
- **深色优先**：端到端加密产品的调性以深色为主视觉；同时提供完整浅色主题，默认跟随系统。
- **信息表达**：技术事实用精确的术语陈述（术语保留英文），不用营销夸张词，不用比喻替代机制描述。
- **零第三方请求**：不引外部 CDN 字体/JS/图片。字体用系统字体栈，图标与示意图全部内联 SVG。

## 2. 色彩系统

语义 token 三层：primitive（不直接用于组件）→ semantic（`--color-*`）→ 组件引用 semantic。
明暗双套，`:root` 为深色默认，`[data-theme="light"]` 与媒体查询覆盖浅色。

### 2.1 深色（默认）

| token | 值 | 用途 | 对比度核对 |
|---|---|---|---|
| `--color-bg` | `#0F172A` | 页面背景 | — |
| `--color-bg-raised` | `#1B2336` | 卡片/区块背景 | — |
| `--color-bg-sunken` | `#0B1120` | 页脚/代码块等下沉区 | — |
| `--color-fg` | `#E2E8F0` | 正文 | 对 bg ≈ 11.6:1（AAA） |
| `--color-fg-strong` | `#F8FAFC` | 标题 | 对 bg ≈ 15.6:1 |
| `--color-fg-muted` | `#94A3B8` | 次要文字 | 对 bg ≈ 5.7:1（AA）；对 bg-raised ≈ 4.9:1（AA） |
| `--color-accent` | `#22C55E` | 强调/加密语义（绿） | 仅用于图标、边框、标签等非正文小字；正文不整段用 |
| `--color-accent-soft` | `rgba(34,197,94,.12)` | 强调底色 | — |
| `--color-border` | `#334155` | 分隔线/卡片边框 | 装饰性 |
| `--color-focus` | `#7DD3FC` | 焦点环 | 对 bg ≥ 3:1 |
| `--color-warn` | `#FBBF24` | 取舍/注意提示 | 配合文字与图标，不单靠颜色 |

### 2.2 浅色

| token | 值 | 备注 |
|---|---|---|
| `--color-bg` | `#F8FAFC` | |
| `--color-bg-raised` | `#FFFFFF` | |
| `--color-bg-sunken` | `#F1F5F9` | |
| `--color-fg` | `#1E293B` | 对 bg ≈ 12.6:1 |
| `--color-fg-strong` | `#0F172A` | |
| `--color-fg-muted` | `#475569` | 对 bg ≈ 7.0:1；对白卡 ≈ 6.8:1 |
| `--color-accent` | `#047857` | 浅色系加深绿，对 bg ≈ 4.9:1，可作小字 |
| `--color-accent-soft` | `rgba(4,120,87,.10)` | |
| `--color-border` | `#CBD5E1` | |
| `--color-focus` | `#0369A1` | |
| `--color-warn` | `#92400E` | |

规则：功能色必须搭配文字或图标，不做颜色唯一语义；组件内不写裸 hex，一律引 token。

## 3. 字体

零第三方请求约束下使用系统字体栈（方向对齐 Developer Mono 配对：sans 正文 + mono 机器值）：

- 正文/标题：`-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif`
- 等宽（密钥、哈希、命令、协议字段等机器值）：`ui-monospace, "SF Mono", Menlo, Consolas, "JetBrains Mono", monospace`

### 字阶（fluid，clamp）

| 角色 | 规格 | 行高 | 字重 |
|---|---|---|---|
| Display（Hero） | clamp(2rem, 1.4rem+3vw, 3.25rem) | 1.15 | 700，letter-spacing -0.02em |
| H2（节标题） | clamp(1.5rem, 1.2rem+1.5vw, 2rem) | 1.25 | 650 |
| H3 | 1.125rem–1.25rem | 1.35 | 600 |
| 正文 | 1rem（16px，移动端不缩小） | 1.7 | 400 |
| 次要/注释 | 0.875rem | 1.6 | 400，fg-muted |
| 标签/眉毛文本 | 0.8125rem | 1.4 | 500，大写 +0.08em 或中文加宽字距 |
| 等宽机器值 | 0.875em 相对上下文 | 1.5 | 450 |

行长：正文容器 max-width 65–75 字符（`max-inline-size: 68ch` 变体）；标题 `text-wrap: balance`。

## 4. 间距、布局、断点

- 间距刻度：4 / 8 / 12 / 16 / 24 / 32 / 48 / 64 / 96 px（`--space-1`…`--space-9`）。
- 内容容器：`max-width: 1080px`，两侧 `clamp(16px, 4vw, 48px)` 内边距。
- 节间距：移动端 64px，桌面 96–128px；区块内分组间距 24–32px。
- 断点：`640px`（手机→大手机）/ `768px`（平板）/ `1024px`（桌面栅格生效）/ `1280px`（上限）。
- 栅格：桌面特性卡 3 列、加密分层 2 列；768px 以下一律单列堆叠；禁止任何横向滚动。
- z-index 刻度：sticky 导航 40，移动端菜单 50；无其他层叠上下文滥用。

## 5. 组件规范

### 5.1 顶部导航
sticky，背景 `color-mix` 半透明 + `backdrop-filter`（不支持时退化为实色）；左 logo（SVG 标记 + 字标），
右锚点链接（特性 / 加密 / 助记词 / 定价 / FAQ / 隐私政策）+ 主题切换按钮。768px 以下收纳进
`<button aria-expanded>` 触发的下拉菜单，Esc 可关、点击外部可关，焦点环可见。

### 5.2 Hero
左对齐文案（桌面）/居中收窄（移动）：眉毛标签「端到端加密 · 无账号体系」、Display 标题、一段价值陈述、
技术事实徽章行（XChaCha20-Poly1305 / SQLCipher / iroh QUIC+TLS 1.3 / Loro CRDT / BIP-39）。
无 CTA 按钮——Hero 的「动作」只有向下阅读的锚点链接（「了解加密原理」式文本链接）。
配密钥体系 SVG 示意图（装饰性，`aria-hidden`，同时配文字版说明保证信息可达）。

### 5.3 特性卡片
图标（内联 SVG，stroke 1.5，统一视觉语言）+ H3 + 一句事实陈述。不夸大、不发明功能。

### 5.4 加密原理节
分层表格/卡片列表（传输/笔记快照/同步信封/整库/附件/配对信道）+ 数据流 SVG 示意图：
设备 A →（LAN mDNS 直连 / WAN 打洞 / relay 纯转发）→ 设备 B，标注「relay 只见 TLS 密文流」。

### 5.5 助记词取舍节
「取舍卡」版式：左侧收益（无账号、无找回攻击面、无服务端凭证库），右侧代价（丢失即不可恢复），
用 warn 色小标签标「这是设计选择，不是缺陷」并给抄写建议。

### 5.6 定价说明
只讲策略：LAN 免费 / 买断 ¥30 一次性不限设备数 / 中继订阅已下线。用对比表格呈现能力分层，
不出现购买按钮、支付入口或「立即」「马上」类转化词。

### 5.7 FAQ
原生 `<details>/<summary>` 手风琴：零 JS 可用、键盘天然可操作；`summary` 焦点环 + hover 态；
展开动画仅对非 reduced-motion 用户做 content 淡入。

### 5.8 页脚
三栏（桌面）/堆叠（移动）：版权与作者、联系邮箱、链接列（隐私政策、cardmind-relay 开源仓、许可证说明）。

## 6. 动效

- 全局动效预算：每屏最多 1–2 处非必要动效；hover/焦点过渡 150–250ms，`ease-out`。
- 滚动进入：`opacity 0→1 + translateY(12px→0)`，300–400ms，`power1.out` 等价缓动 `cubic-bezier(.25,.46,.45,.94)`；
  IntersectionObserver 触发，元素进视口 90% 前完成；不交错超过 50ms/项。
- 只动 transform/opacity，不动 width/height/top/left，不引发布局偏移。
- `prefers-reduced-motion: reduce`：全部进入动画与平滑滚动关闭，内容直接呈现终态。
- JS 失败/禁用：不依赖任何 JS 即可完整阅读（动画初始态由 JS 添加，非 CSS 默认隐藏）。

## 7. 无障碍要求（验收线）

- 语义化：`header/nav/main/section/footer/h1…h3` 层级不跳级；每页恰好一个 h1；`skip-link` 跳转主内容。
- 对比度：正文 ≥ 4.5:1，大标题 ≥ 3:1，焦点环 ≥ 3:1；muted 文字不用于关键信息唯一载体。
- 键盘：Tab 顺序与视觉一致；所有可交互元素焦点可见（2–3px ring + 2px offset）；无键盘陷阱。
- 图标：装饰性 SVG `aria-hidden="true" focusable="false"`；有意义的图必有文字伴随。
- 触达：所有可点目标 ≥ 44×44px（导航链接经 padding 达成），间距 ≥ 8px；`touch-action: manipulation`。
- 主题切换按钮：`aria-label` + `aria-pressed`；选择持久化 localStorage，无 JS 时跟随系统。
- 缩放：viewport 不锁缩放；200% 缩放下无内容丢失。

## 8. 性能与 SEO

- 首屏预算：HTML+CSS+JS+内联 SVG 总计 < 100KB；无图片请求（截图位预留占位，不入库假图）。
- CSS 单文件 `<link>`，JS 单文件 `defer`；无渲染阻塞第三方资源。
- SEO：每页独立 `title`/`meta description`、canonical、OG/Twitter 卡片 meta（og:image 暂缺，留 TODO）、
  `lang="zh-CN"`、语义化结构；FAQ 内容在 HTML 中直出（非 JS 注入）。

## 9. 合规文案红线

- 不出现「立即购买/下载/免费试用/马上体验」等转化按钮或链接。
- 安装方式仅作产品现状事实陈述（如「当前版本 v0.1.0 已经 brew cask / scoop 分发」），不附命令行诱导执行——
  经裁决：连安装命令也不放，避免变相下载入口。
- 不自称「密码产品/加密软件」；表述为「采用标准端到端加密算法的笔记应用」。
- 定价只陈述策略，不引导交易；license 激活在 app 内完成的事实可陈述，但不作为行动号召。
- 技术宣称必须能在 CardMind 仓文档中找到出处；不确定不写。

## 10. 截图占位

应用界面截图暂缺：预留 `figure.screenshot-placeholder` 位（虚线框 + 居中文本「界面截图待补充」+ HTML 注释 TODO），
视觉由特性卡与 SVG 示意图承担。禁止用假截图或 stock 图糊弄。