# cardmind-site

CardMind 官方网站（纯介绍性质静态站）。

## 性质与边界

- 本站只介绍产品：**不含购买入口、不含下载链接、不含任何形式的转化按钮**。
- 零构建依赖、零运行时框架、零第三方请求（无 CDN 字体/JS/图片；图标与示意图全部内联 SVG）。
- 文案中的技术事实均以 CardMind 仓文档为准（docs/e2ee-and-compliance.md、docs/cli-parity.md、docs/licensing-client-integration.md），不确定的不写。

## 结构

- index.html — 主页（Hero / 特性 / 加密原理 / 助记词取舍 / 定价说明 / FAQ）
- privacy.html — 隐私政策
- css/site.css — 全部样式（CSS 变量，明暗双主题，深色优先）
- js/site.js — 极简交互（主题切换、移动菜单、滚动进入动画），无 JS 时内容完整可读
- docs/DESIGN.md — 设计规范 v1.0

## 本地预览

```bash
python3 -m http.server 8931
# 打开 http://127.0.0.1:8931/
```

## 待办

- TODO(screenshot)：应用界面截图占位（index.html「界面」一节），待真实截图
- TODO：og:image 社交分享图（1200×630）

## License

站点内容 © 2026 alexcdever。代码部分 MIT。
