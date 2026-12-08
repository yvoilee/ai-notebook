# AI 学习与实践

用中文持续沉淀 AI 学习、源码研究与动手实践。当前主题是 Agent / Agent Harness：按 11 类工程范式组织学习文档，以真实开源项目为样本，区分源码事实、教学简化和方法推断。

- [在线站点](https://yvoilee.github.io/ai-notebook/)
- [Agent 范式学习地图](agent-paradigms/README.md)
- [项目梳理与研究路线](开源-Agent-Harness-项目梳理-2026-08.md)
- [开源项目重筛与研究路线](AI_AGENT_HARNESS_开源项目重筛与研究路线.md)

## 本地运行

需要 Node.js 22 或更高版本。

```bash
npm install
npm run docs:dev
```

打开终端输出的本地地址。生成与预览生产站点：

```bash
npm run docs:build
npm run docs:preview
```

构建产物位于 `.vitepress/dist/`，VitePress 会检查内部失效链接。

## GitHub Pages 发布

站点使用 VitePress，项目 Pages 路径为 `/ai-notebook/`。首次发布前，在仓库 **Settings → Pages → Build and deployment → Source** 中选择 **GitHub Actions**。

合并到 `main` 分支后，`.github/workflows/deploy-pages.yml` 会自动构建并部署；也可以在 Actions 页面手动运行 **Deploy VitePress site to GitHub Pages**。

## 内容维护

新增或修改 Agent 范式篇章时，同步 `agent-paradigms/README.md` 和 `.vitepress/config.mts` 中的目录与导航。技术事实优先引用官方仓库、官方文档和具体源码路径，并注明访问基准日期。
