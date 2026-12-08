import { defineConfig } from 'vitepress'

export default defineConfig({
  lang: 'zh-CN',
  title: 'AI 学习与实践',
  description: '从开源项目源码研究到可复用的 Agent 工程范式',
  base: '/ai-notebook/',
  srcExclude: ['README.md', 'CLAUDE.md', 'docs/**'],
  themeConfig: {
    nav: [
      { text: '学习地图', link: '/agent-paradigms/README' },
      { text: '研究报告', link: '/开源-Agent-Harness-项目梳理-2026-08' },
      { text: 'GitHub', link: 'https://github.com/yvoilee/ai-notebook' },
    ],
    sidebar: {
      '/agent-paradigms/': [
        {
          text: 'Agent 范式系列',
          items: [
            { text: '学习地图', link: '/agent-paradigms/README' },
            { text: '01 · 极简 Agent Loop', link: '/agent-paradigms/01-极简-Agent-Loop' },
            { text: '02 · Action Model', link: '/agent-paradigms/02-Action-Model' },
            { text: '03 · Workspace 与 Runtime 隔离', link: '/agent-paradigms/03-Workspace与Runtime隔离' },
            { text: '04 · 权限、审批与 Sandbox', link: '/agent-paradigms/04-权限审批与Sandbox' },
            { text: '05 · 上下文装配、压缩与外置', link: '/agent-paradigms/05-上下文装配压缩与外置' },
            { text: '06 · Durable State、Checkpoint 与恢复', link: '/agent-paradigms/06-Durable-State与恢复' },
            { text: '07 · 长期记忆与程序性技能', link: '/agent-paradigms/07-长期记忆与程序性技能' },
            { text: '08 · 子 Agent 委派与上下文隔离', link: '/agent-paradigms/08-子Agent委派与上下文隔离' },
            { text: '09 · Gateway、Heartbeat 与 Scheduler', link: '/agent-paradigms/09-Gateway-Heartbeat与Scheduler' },
            { text: '10 · 可观测性、回放与评测', link: '/agent-paradigms/10-可观测性回放与评测' },
            { text: '11 · 领域观察—行动接口', link: '/agent-paradigms/11-领域观察行动接口' },
          ],
        },
      ],
      '/': [
        {
          text: '研究报告',
          items: [
            { text: '项目梳理与研究路线', link: '/开源-Agent-Harness-项目梳理-2026-08' },
            { text: '开源项目重筛与研究路线', link: '/AI_AGENT_HARNESS_开源项目重筛与研究路线' },
          ],
        },
      ],
    },
    search: {
      provider: 'local',
      options: {
        locales: {
          root: {
            translations: {
              button: { buttonText: '搜索', buttonAriaLabel: '搜索' },
              modal: {
                noResultsText: '无法找到相关结果',
                resetButtonTitle: '清除查询条件',
                footer: {
                  selectText: '选择',
                  navigateText: '切换',
                  closeText: '关闭',
                  searchByText: '搜索提供者',
                },
              },
            },
          },
        },
        miniSearch: {
          options: {
            tokenize: (text: string) => {
              const segmenter = new Intl.Segmenter('zh-CN', { granularity: 'word' })
              return Array.from(segmenter.segment(text), ({ segment }) => segment).filter(
                (segment) => segment.trim().length > 0,
              )
            },
          },
        },
      },
    },
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    socialLinks: [{ icon: 'github', link: 'https://github.com/yvoilee/ai-notebook' }],
  },
})
