# VitePress GitHub Pages 在线站点设计

## 目标与原因

将现有中文 AI 学习与实践知识库改造成可通过 `https://yvoilee.github.io/ai-notebook/` 浏览的文档站。读者应从首页进入学习地图，按顺序阅读 11 篇 Agent 范式文档，查找研究报告，并使用站内搜索定位内容。

## 范围

- 保留现有 Markdown 文件作为唯一正文来源，不复制正文到新的内容目录。
- 增加中文学习首页、顶部导航、系列侧边栏、本页目录和本地全文搜索。
- 使用 GitHub Actions 在 `main` 分支更新后构建并部署 GitHub Pages，同时支持手动触发。
- 提供本地开发、构建、预览和发布说明。
- 不增加后端、账号、评论、统计、自定义域名或在线编辑。
- 不改写既有技术内容；只调整发布后会失效的开发文档相对链接。

## 方案比较

1. **VitePress（选定）**：直接消费现有 Markdown，内置文档导航和本地搜索，适合中文技术文档；需要 Node 工具链，但构建和部署简单。
2. **MkDocs Material**：同样满足文档与搜索需求，但需要引入新的 Python 包体系；当前仓库没有 Python 项目，不能复用既有工具链。
3. **GitHub Pages 原生 Jekyll**：配置最少，但全文搜索、系列导航和文档阅读体验需要额外插件或脚本，不符合推荐站点目标。

## 架构

VitePress 以仓库根目录为源码目录。`index.md` 是站点首页，`.vitepress/config.mts` 固定 `base: '/ai-notebook/'`，配置中文界面、导航、11 篇系列侧边栏和 `local` 搜索。`README.md`、`CLAUDE.md` 与 `docs/**` 属于仓库开发材料，通过 `srcExclude` 排除，不成为公开页面。

现有 `agent-paradigms/README.md` 与根目录研究报告继续互相链接。指向被排除设计规格的相对链接改为 GitHub 仓库绝对链接，其他正文链接保持不变。

GitHub Actions 使用 Node 22 和 `npm ci` 构建 `.vitepress/dist`，再通过官方 Pages actions 发布。工作流仅在 `main` 推送或手动触发时运行；首次发布仍需仓库所有者在 Settings → Pages 选择 GitHub Actions 作为来源。

## 文件职责

- `package.json` / `package-lock.json`：固定 VitePress 开发依赖和 dev/build/preview 命令。
- `.vitepress/config.mts`：站点元数据、项目 Pages base、导航、侧边栏、搜索和发布排除项。
- `index.md`：学习首页及通往学习地图、研究报告的入口。
- `.github/workflows/deploy-pages.yml`：构建与部署流水线。
- `README.md`：仓库入口、本地命令和 Pages 发布说明。
- `.gitignore`：忽略 VitePress 缓存、构建产物和 Node 依赖。
- `agent-paradigms/README.md`：仅将设计规格链接改为 GitHub 绝对链接。

## 验收

- `npm ci && npm run docs:build` 成功，无失效内部链接。
- 首页、学习地图、11 篇正文和两份研究报告均生成静态页面。
- 生产预览下 `/ai-notebook/` base 生效，中文 URL、首页跳转和系列导航可用。
- 本地搜索能检索正文术语，桌面与手机宽度均无横向页面溢出或控制台错误。
- 不自动提交、推送或修改 GitHub 仓库设置；这些远程操作需用户另行确认。
