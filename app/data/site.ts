export const profile = {
  name: 'Yusuf Benjamin',
  role: 'Software Engineer',
  focus: 'Frontend & Full Stack',
  location: 'Cape Town, South Africa',
  email: 'yusuf.benjamin@outlook.com',
  url: 'https://mybenjamin.dev',
  resume: '/yusuf-benjamin-resume.pdf',
  availability: 'Open to remote frontend and full stack roles',
  headline: 'I build fast, accessible front-ends for products people use every day.',
  intro:
    'Software engineer in Cape Town. For eight years I’ve shipped Vue, Nuxt, Angular and TypeScript: checkout for a 1.7-million-user store, a crypto help centre, an AI support chatbot, and tools that replaced spreadsheets.',
  socials: [
    { label: 'LinkedIn', to: 'https://linkedin.com/in/yusufbenjamin/', icon: 'i-simple-icons-linkedin' },
    { label: 'GitHub', to: 'https://github.com/mybenjamin', icon: 'i-simple-icons-github' },
    { label: 'GitHub (work)', to: 'https://github.com/y-benjamin', icon: 'i-lucide-briefcase' }
  ]
}

export const whatIDo = {
  title: 'A little about what I do',
  paragraphs: [
    'I’m a frontend engineer who likes to own a feature end to end: understand the problem, shape the UI, build the API behind it, and keep watching once it’s live.',
    'My best work sits where product, speed and accessibility meet: a checkout that can’t break, a help centre that has to calm people down, an internal tool that quietly replaces a spreadsheet and a lot of phone calls.'
  ],
  pillars: [
    { icon: 'i-lucide-zap', title: 'Performance', text: 'Fast pages, lean bundles, and monitoring that catches a regression before a customer does.' },
    { icon: 'i-lucide-accessibility', title: 'Accessibility', text: 'Interfaces that work with a keyboard, a screen reader and a slow connection.' },
    { icon: 'i-lucide-layers', title: 'Full stack delivery', text: 'At home in the NestJS and Node layer behind the UI, not only in the components.' }
  ]
}

/* How I work with AI. Written for Yusuf to edit: keep it true to how you actually work. */
export const aiWorkflow = {
  title: 'How I work with Claude',
  intro:
    'I use Claude, Anthropic’s AI model, as a pair programmer, mostly through Claude Code in my editor and terminal. It takes the slow, mechanical parts so I can spend my time on the parts that need judgement.',
  steps: [
    {
      title: 'Explore',
      text: 'Before I commit to an approach, I have Claude sketch two or three, sometimes as real branches I can click through. This site’s redesign started as three directions side by side.'
    },
    {
      title: 'Build',
      text: 'I write the brief and the constraints. Claude drafts against the repo’s own patterns, types and lint rules, and I read every diff before it lands.'
    },
    {
      title: 'Check',
      text: 'A second pass for bugs, accessibility and edge cases, then the tests and a look in a real browser. Nothing ships because a model said it was fine.'
    }
  ],
  principle: 'The AI does a lot of the typing. The decisions, and the responsibility for them, stay mine.'
}

export type Brand = 'superbalist' | 'luno' | 'kurtosys' | 'ioco'

export interface CaseStudyPart {
  title: string
  body: string[]
  bullets?: string[]
}

export interface CaseStudy {
  slug: string
  company: string
  role: string
  period: string
  category: string
  status?: string
  title: string
  summary: string
  lede: string
  stats: { value: string, label: string }[]
  facts: { label: string, value: string }[]
  stack: string[]
  parts: CaseStudyPart[]
  brand: Brand
}

export const caseStudies: CaseStudy[] = [
  {
    slug: 'superbalist',
    company: 'Superbalist',
    role: 'Software Engineer',
    period: 'April 2023 – Present',
    category: 'Ecommerce, frontend and BFF',
    status: 'Current',
    title: 'Keeping a 1.7-million-user store fast, stable and accessible',
    summary:
      'Checkout, returns and sign-in on a Nuxt storefront, plus the NestJS backend-for-frontend that feeds them.',
    lede:
      'Superbalist is one of South Africa’s largest online fashion stores. I build the customer-facing web platform, where a single change can touch checkout, revenue and about 1.7 million active users.',
    stats: [
      { value: '1.7M', label: 'active users on the storefront I ship to' },
      { value: '2 layers', label: 'Nuxt UI and NestJS BFF, both mine to change' },
      { value: 'A/B', label: 'tests and staged rollouts behind each big change' }
    ],
    facts: [
      { label: 'Company', value: 'Superbalist' },
      { label: 'My part', value: 'Frontend features, BFF endpoints, experimentation' },
      { label: 'When', value: 'April 2023 – present' },
      { label: 'Stack', value: 'Vue, Nuxt, NestJS, TypeScript, GTM' }
    ],
    stack: ['Vue', 'Nuxt', 'NestJS', 'TypeScript', 'Google Tag Manager'],
    parts: [
      {
        title: 'One feature, both layers',
        body: [
          'The storefront is a Vue and Nuxt app that talks to a NestJS backend-for-frontend (BFF). The BFF gathers data from internal APIs and hands the UI exactly the shape it needs, so the browser does less work.',
          'I build on both sides of that line: the screen a customer sees and the endpoint behind it. A feature ships as one piece, with no hand-off between teams in the middle.'
        ]
      },
      {
        title: 'The flows that can’t break',
        body: [
          'Most of my work sits where a bug costs money or trust, so it is tested, rolled out gradually and watched after release.'
        ],
        bullets: [
          'Checkout: the last steps between a full cart and a paid order.',
          'Returns: sending an item back without calling support.',
          'Sign-in and accounts: secure without being a chore.',
          'Shared UI components the rest of the storefront builds on.'
        ]
      },
      {
        title: 'Shipping safely, measuring honestly',
        body: [
          'I run A/B tests and staged rollouts so the team can try an idea on part of the traffic, keep what works and drop what doesn’t.',
          'I also wire up Google Tag Manager so marketing and analytics get data they can trust, without slowing the page down.'
        ]
      },
      {
        title: 'Fast, findable, usable by everyone',
        body: [
          'With other teams I keep the platform search-friendly, accessible and quick. I also watch error monitoring and fix regressions early, so the store stays reliable as the codebase grows.'
        ]
      }
    ],
    brand: 'superbalist'
  },
  {
    slug: 'luno',
    company: 'Luno',
    role: 'Software Engineer',
    period: 'September 2021 – February 2023',
    category: 'Fintech, help centre and AI support',
    title: 'Owning the help centre for a global crypto platform',
    summary:
      'The only web engineer in my pod: I owned Luno’s help centre, added live chat and built Toshi, its AI support chatbot.',
    lede:
      'Luno lets people buy, sell and learn about crypto. When something goes wrong with someone’s money, the help centre is where they go first, so it has to be clear, quick and calming.',
    stats: [
      { value: '1 of 1', label: 'web engineers in my product pod' },
      { value: 'Toshi', label: 'the AI support chatbot I built on ADA' },
      { value: '2 routes', label: 'to help: instant answers, or a person on live chat' }
    ],
    facts: [
      { label: 'Company', value: 'Luno' },
      { label: 'My part', value: 'Technical owner, help centre web' },
      { label: 'When', value: 'September 2021 – February 2023' },
      { label: 'Stack', value: 'TypeScript, web platform, ADA, live chat' }
    ],
    stack: ['TypeScript', 'ADA', 'Live chat', 'Testing'],
    parts: [
      {
        title: 'Owning a product on my own',
        body: [
          'As the only web engineer in my pod, I was the technical owner of the help centre. I took features from idea to production and made it easier for customers to find an answer themselves or reach someone who could help.'
        ]
      },
      {
        title: 'Live chat, then Toshi',
        body: [
          'First I brought a third-party live chat platform into the help experience. Then I built Toshi, an AI support chatbot on the ADA platform, which answers common questions straight away and hands off to a person when it can’t.'
        ]
      },
      {
        title: 'Raising the bar for the team',
        body: [
          'Alongside features, I led several UI updates and pushed up code quality and test coverage. I also helped grow the team: interviewing candidates and giving feedback in code and design reviews.'
        ]
      }
    ],
    brand: 'luno'
  },
  {
    slug: 'ioco',
    company: 'IOCO (EOH)',
    role: 'Software Engineer',
    period: 'March 2018 – October 2020',
    category: 'Consulting, client and internal tools',
    title: 'Turning paper and spreadsheets into web tools',
    summary:
      'Two and a half years of consulting: booking systems, admin portals and internal tools that replaced manual work for five-plus clients.',
    lede:
      'At IOCO I moved between client projects, usually in small agile teams, building Vue front-ends and the admin tools behind them. It is where I learned to ship for people who aren’t engineers.',
    stats: [
      { value: '5+', label: 'client projects delivered' },
      { value: '2.5 yrs', label: 'of consulting across very different businesses' },
      { value: 'Paper → web', label: 'manual processes replaced with tools' }
    ],
    facts: [
      { label: 'Company', value: 'IOCO (formerly EOH)' },
      { label: 'My part', value: 'Frontend development, analysis, documentation' },
      { label: 'When', value: 'March 2018 – October 2020' },
      { label: 'Stack', value: 'Vue.js, ASP.NET MVC, SQL Server' }
    ],
    stack: ['Vue.js', 'ASP.NET MVC', 'SQL Server', 'T-SQL'],
    parts: [
      {
        title: 'Global Load Control admin portal',
        body: [
          'A system to replace a manual process for logging flight issues. The requirements kept changing, so I built it to be generic and configurable rather than hard-coded to one version of the process.'
        ]
      },
      {
        title: 'Me2You',
        body: [
          'A Vue.js site connecting students with tutors, with booking and forms on the front and an admin portal behind them.'
        ]
      },
      {
        title: 'CPGR’s BeHappy2BeYou',
        body: [
          'Client and admin portals for a three-part marketing product. I focused on the UI, the user experience and validation, so people got clear feedback as they filled things in.'
        ]
      },
      {
        title: 'Pick n Pay and Presles',
        body: [
          'At Pick n Pay, a small agile team and I built web apps quickly to automate day-to-day internal work. For Presles, I read through a legacy commissions monolith and wrote down its business rules, so a business analyst could finally see how it worked.'
        ]
      }
    ],
    brand: 'ioco'
  }
]

export interface Chapter {
  label: string
  company: string
  role: string
  period: string
  title: string
  body: string[]
  pickedUp: string
  brand: Brand
}

export const chapters: Chapter[] = [
  {
    label: 'Now',
    company: 'Superbalist',
    role: 'Software Engineer',
    period: '2023 – present',
    title: 'Shipping on a large ecommerce platform',
    body: [
      'Building checkout, returns and authentication on a Nuxt storefront with a NestJS BFF, for about 1.7 million active users.',
      'Running A/B tests and rollouts, wiring up analytics, and keeping the site fast, accessible and stable.'
    ],
    pickedUp: 'Experimentation, BFF architecture, performance at scale',
    brand: 'superbalist'
  },
  {
    label: '03',
    company: 'Luno',
    role: 'Software Engineer',
    period: '2021 – 2023',
    title: 'Owning a product surface on my own',
    body: [
      'The only web engineer in my pod, and technical owner of the help centre.',
      'Added live chat, built the Toshi AI chatbot on ADA, and raised testing and code quality.'
    ],
    pickedUp: 'Ownership, conversational support, hiring',
    brand: 'luno'
  },
  {
    label: '02',
    company: 'Kurtosys Systems',
    role: 'Software Engineer',
    period: '2020 – 2021',
    title: 'Financial tools for client websites',
    body: [
      'In the implementations team, building financial tools as React web components that clients embedded in their own websites, plus the change requests, fixes and maintenance that kept them running.'
    ],
    pickedUp: 'React, web components, client delivery',
    brand: 'kurtosys'
  },
  {
    label: '01',
    company: 'IOCO (EOH)',
    role: 'Software Engineer',
    period: '2018 – 2020',
    title: 'Learning the trade by shipping for clients',
    body: [
      'Vue front-ends, booking systems and admin portals for a range of clients, often replacing manual processes.',
      'Also documented legacy systems so the business could understand its own rules.'
    ],
    pickedUp: 'Vue, .NET, SQL Server, working with clients',
    brand: 'ioco'
  }
]

export const skills = [
  { group: 'Frontend', items: ['Vue.js', 'Nuxt', 'Angular', 'React', 'Tailwind CSS', 'Nuxt UI', 'Angular Material', 'Redux', 'Storybook', 'Webpack', 'Bootstrap', 'Figma'] },
  { group: 'Languages', items: ['TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Sass / SCSS', 'T-SQL'] },
  { group: 'Backend', items: ['Node.js', 'NestJS', 'ASP.NET MVC', 'Microsoft SQL Server'] },
  { group: 'Tools & platforms', items: ['Git / GitLab', 'Docker', 'Azure', 'Google Cloud', 'Google Tag Manager', 'Jira', 'Jasmine'] },
  { group: 'Ways of working', items: ['Agile', 'Scrum', 'A/B testing', 'Code review', 'Accessibility'] }
]

export const certifications = ['Microsoft Certified Professional']

export const lookingFor = [
  'A tech-first company building a product people rely on, or internal tools that make a team faster.',
  'Remote work, with a team whose culture and values line up with mine.',
  'Room to own outcomes, not just close tickets.'
]
