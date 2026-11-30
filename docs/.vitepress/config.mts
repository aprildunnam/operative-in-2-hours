import { defineConfig } from 'vitepress'

export default defineConfig({
  title: 'Operative in 2 Hours',
  description: 'An ESPC26 hands-on adaptation of Microsoft Agent Academy.',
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
        text: 'Your 105-minute mission',
        items: [
          { text: 'Briefing & prerequisites', link: '/' },
          { text: '1. Import the foundation · 30 min', link: '/lab/01-foundation' },
          { text: '2. Create the agent · 15 min', link: '/lab/02-agent' },
          { text: '3. Skills & live data · 20 min', link: '/lab/03-skills-and-data' },
          { text: '4. Intake, match & apply · 30 min', link: '/lab/04-pipeline' },
          { text: '5. Verify & debrief · 10 min', link: '/lab/05-verify' }
        ]
      },
      {
        text: 'Field kit',
        items: [
          { text: 'Downloads', link: '/downloads' },
          { text: 'Troubleshooting', link: '/troubleshooting' },
          { text: 'Extensions & Agent Academy', link: '/extensions' },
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
