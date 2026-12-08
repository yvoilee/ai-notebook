# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 项目定位

这是一个用中文持续沉淀 AI 学习、源码研究与动手实践的知识库。目前内容集中于 Agent / Agent Harness，交付物为 Markdown 和 CSV，不是可运行应用。

仓库没有统一的安装、构建、lint、应用启动或单元测试命令。文档中的 Python、TypeScript、Rust 代码块用于解释机制或支撑练习，不应默认视为可直接执行的项目代码。新增可运行实践时，在对应主题目录的 README 中记录该实践实际的依赖、运行和测试命令。

## 内容架构与阅读入口

- `开源-Agent-Harness-项目梳理-2026-08.md`：Agent 范式系列的研究背景，负责项目筛选、样本边界和 11 类范式提纲。
- `agent-paradigms/README.md`：系列主入口与术语中心，维护四层架构定义、范式依赖、学习路线和项目—范式矩阵。修改篇章主题、顺序或项目定位时，必须同步这里。
- `agent-paradigms/01-*.md` 至 `11-*.md`：每篇只讲一个范式，遵循相同十章教学结构，从最小模型进入主项目源码，再扩展到横向对比、方法论、练习和边界。完整结构契约见 `docs/superpowers/specs/2026-08-30-agent-paradigms-learning-series-design.md`。
- `AI_AGENT_HARNESS_开源项目重筛与研究路线.md` 与 `agent-harness-project-matrix.csv`：另一份项目重筛报告及其 U/L/H/X/O 评分矩阵。它们与上述背景报告的基准日期、样本分层不同，不要静默合并评分或梯队结论。
- `docs/superpowers/plans/2026-08-30-agent-paradigms-learning-series.md`：已完成系列的历史执行记录，不是当前待办清单；其中未勾选项不代表仍未完成。

## 写作与维护约定

- 以中文讲解为主，关键术语首次出现时保留英文。统一使用 `Agent`、`Agent Harness`、`Agent Runtime / Control Plane`、`Agent Product` 四层术语，并区分 history/context、checkpoint/memory、delegation/handoff/agent-as-tool、heartbeat/cron/scheduler/event subscription。
- 按范式组织学习材料，而不是为每个项目重复写 README 摘要。重点解释状态、控制流、设计取舍、失败模式和安全边界。
- 技术事实优先引用官方仓库、官方文档和具体源码路径，并注明访问基准日期；快速演进的实现尽量固定到 commit、tag 或明确分支。项目方 benchmark 只能作为项目自述。
- 明确区分源码事实、教学等价代码和方法论推断。主项目代码使用其原生语言，片段一般不超过 60 行；教学改写必须标注，不能用省略号隐藏关键错误处理、终止条件或状态变化。
- 新增或实质修改范式篇章时，保留十章模板，并同步 README 的目录、依赖、路线、矩阵及相关交叉链接。较大写作任务先阅读对应设计规格，而不是从旧执行计划重新生成整套文档。
- 后续 AI 主题应建立自己的主题目录和 README 入口，并从相关研究文档链接；不要把非 Agent Harness 内容继续塞入现有 11 篇系列。

## 文档校验

在仓库根目录运行：

```bash
find agent-paradigms -maxdepth 1 -name '*.md' | wc -l
rg --files-without-match '^## 1\. 一句话掌握$' agent-paradigms/[0-9][0-9]-*.md
rg --files-without-match '^## 10\. 边界与延伸阅读$' agent-paradigms/[0-9][0-9]-*.md
rg -n 'TBD|TODO|\[To be written\]|\[Content here\]' agent-paradigms
```

第一条应输出 `12`；后三条无输出即通过，ripgrep 无匹配时返回退出码 `1`。不要使用历史计划中的 `rg -L` 检查缺失章节：在当前 ripgrep 中 `-L` 表示跟随符号链接，正确参数是 `--files-without-match`。

修改相对链接或文件名后，还应检查受影响文档中的链接目标、Markdown 表格和代码围栏；仓库目前没有自动化 Markdown lint。
