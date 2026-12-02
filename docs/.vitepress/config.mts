import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Operative in 2 Hours',
  description: 'Get hands-on with the Microsoft Copilot Harness: build a multi-agent system with skills and MCP integration, plus optional evaluations and publishing at ESPC26.',
  base: '/operative-in-2-hours/',
  appearance: 'dark',
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    siteTitle: 'ESPC26 | Operative',
    search: { provider: 'local' },
    nav: [
      { text: 'Start lab', link: '/lab/01-foundation' },
      { text: 'Downloads', link: '/downloads' },
      { text: 'Agent Academy ↗', link: 'https://microsoft.github.io/agent-academy/operative-nextgen/' }
    ],
    sidebar: [
      {
        text: 'Workshop',
        items: [
          { text: 'Overview', link: '/' },
          { text: '1. Import the foundation · 25 min', link: '/lab/01-foundation' },
          { text: '2. Create the agent · 8 min', link: '/lab/02-agent' },
          { text: '3. Skills & live data · 12 min', link: '/lab/03-skills-and-data' },
          { text: '4. Connected specialist · 15 min', link: '/lab/04-connected-agent' },
          { text: '5. Intake, match & apply · 20 min', link: '/lab/04-pipeline' }
        ]
      },
      {
        text: 'Optional labs',
        items: [
          { text: '6. Generate the document · 10 min', link: '/lab/06-document' },
          { text: 'Evaluate & publish · 15 min', link: '/lab/07-evaluate-and-publish' },
          { text: 'More practice & Agent Academy', link: '/extensions' },
          { text: 'Record checks', link: '/lab/05-verify' }
        ]
      },
      {
        text: 'Field kit',
        items: [
          { text: 'Downloads', link: '/downloads' },
          { text: 'Troubleshooting', link: '/troubleshooting' },
          { text: 'Facilitator guide', link: '/facilitator' },
          { text: 'Credits & provenance', link: '/credits' }
        ]
      }
    ],
    socialLinks: [
      { icon: 'github', link: 'https://github.com/aprildunnam/operative-in-2-hours' }
    ],
    footer: {
      message: 'ESPC26 workshop adaptation. Based on Microsoft Agent Academy; not the complete Operative course.',
      copyright: 'Agent Academy content © Microsoft Corporation (MIT). ESPC branding belongs to its respective owners.'
    },
    editLink: {
      pattern: 'https://github.com/aprildunnam/operative-in-2-hours/edit/main/docs/:path'
    }
  }
})
