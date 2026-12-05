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
    'Software engineer in Cape Town with eight years of shipping Vue, Nuxt, Angular and TypeScript at scale — from a 1.7-million-user ecommerce platform to a crypto help centre and an AI support chatbot.',
  socials: [
    { label: 'LinkedIn', to: 'https://linkedin.com/in/yusufbenjamin/', icon: 'i-simple-icons-linkedin' },
    { label: 'GitHub', to: 'https://github.com/mybenjamin', icon: 'i-simple-icons-github' },
    { label: 'GitHub (work)', to: 'https://github.com/y-benjamin', icon: 'i-lucide-briefcase' }
  ]
}

export const whatIDo = {
  title: 'A little about what I do',
  paragraphs: [
    'I’m a front-end focused engineer who likes owning a feature end to end: understanding the problem, shaping the UI, wiring up the APIs behind it, and keeping an eye on it after it ships.',
    'Most of my work lives where product, performance and accessibility meet — checkout flows that can’t break, help centres that have to calm people down, and internal tools that quietly replace a spreadsheet and a lot of phone calls.'
  ],
  pillars: [
    { icon: 'i-lucide-zap', title: 'Performance', text: 'Fast pages, lean bundles, and monitoring that catches regressions before customers do.' },
    { icon: 'i-lucide-accessibility', title: 'Accessibility', text: 'Interfaces that work with a keyboard, a screen reader and a slow connection.' },
    { icon: 'i-lucide-layers', title: 'Full stack delivery', text: 'Comfortable across the BFF layer in NestJS and Node, not just the components.' }
  ]
}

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
  hue: number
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
      'Shipping checkout, returns and authentication on a large Nuxt ecommerce platform, backed by a NestJS backend-for-frontend.',
    lede:
      'Superbalist is one of South Africa’s largest online fashion stores. I work on the customer-facing web platform, where every change touches checkout, revenue and roughly 1.7 million active users.',
    stats: [
      { value: '1.7M', label: 'active users on the platform' },
      { value: 'Nuxt + NestJS', label: 'frontend and BFF I build on' },
      { value: 'Checkout, returns, auth', label: 'core flows I deliver' }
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
        title: 'The platform',
        body: [
          'The storefront is a Vue and Nuxt application talking to a NestJS backend-for-frontend (BFF). The BFF sits between the UI and a set of internal APIs and services, so the frontend gets exactly the data shape it needs and the browser does less work.',
          'I work across both layers: building the screens customers see and the BFF endpoints that feed them.'
        ]
      },
      {
        title: 'Flows that can’t break',
        body: [
          'Most of my feature work is in the parts of the site where a bug costs real money or real trust.'
        ],
        bullets: [
          'Checkout — the last few steps between a full cart and a paid order.',
          'Returns — making it straightforward for customers to send items back.',
          'Authentication — sign-in and account flows that are secure without being painful.',
          'Custom UI components shared across the storefront.'
        ]
      },
      {
        title: 'Experiments and analytics',
        body: [
          'I help run A/B tests and staged feature rollouts so the team can ship changes safely and learn what actually works.',
          'I also integrate Google Tag Manager so marketing and analytics teams get reliable data without slowing the site down.'
        ]
      },
      {
        title: 'SEO, accessibility and performance',
        body: [
          'I work with other teams to keep the platform search-friendly, accessible and fast, and spend time on monitoring errors and preventing regressions so the shopping experience stays reliable as the codebase grows.'
        ]
      }
    ],
    hue: 28
  },
  {
    slug: 'luno',
    company: 'Luno',
    role: 'Software Engineer',
    period: 'September 2021 – February 2023',
    category: 'Fintech, help centre and AI support',
    title: 'Owning the help centre for a global crypto platform',
    summary:
      'Sole web engineer in my pod: I owned Luno’s help centre end to end, added live chat, and built the Toshi AI chatbot.',
    lede:
      'Luno is a crypto platform where people buy, sell and learn about digital currencies. When something goes wrong with money, the help centre is the first place people go — so it has to be clear, fast and calming.',
    stats: [
      { value: 'Sole', label: 'web engineer in the product pod' },
      { value: 'Toshi', label: 'AI chatbot built on the ADA platform' },
      { value: 'End to end', label: 'technical ownership of the help centre' }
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
        title: 'Owning the help centre',
        body: [
          'As the only web engineer in my pod, I took technical ownership of the help centre and drove features from idea to production, improving how customers reach both self-service answers and assisted help.'
        ]
      },
      {
        title: 'Live chat and the Toshi chatbot',
        body: [
          'I integrated a third-party live chat platform into the help experience, then built Toshi — an AI-powered support chatbot on the ADA platform — to answer common questions instantly and hand off to people when needed.'
        ]
      },
      {
        title: 'Quality and culture',
        body: [
          'Alongside features, I led several UI updates, raised code quality and testing coverage, and helped grow the team by interviewing candidates and giving feedback in code and design reviews.'
        ]
      }
    ],
    hue: 190
  },
  {
    slug: 'ioco',
    company: 'IOCO (EOH)',
    role: 'Software Engineer',
    period: 'March 2018 – October 2020',
    category: 'Consulting, client and internal tools',
    title: 'Replacing manual processes with web tools for many clients',
    summary:
      'Two and a half years of consulting work: booking systems, admin portals and internal tools that replaced paper and spreadsheets.',
    lede:
      'At IOCO I worked across a run of client projects, often in small agile teams, building Vue front-ends and the admin tooling behind them.',
    stats: [
      { value: '5+', label: 'client projects delivered' },
      { value: 'Vue.js', label: 'front-ends and admin portals' },
      { value: 'Manual to digital', label: 'processes automated' }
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
          'Built a system to replace a manual process for logging flight issues. Requirements changed often, so the implementation had to be flexible and generic rather than hard-coded to one version of the process.'
        ]
      },
      {
        title: 'Me2You',
        body: [
          'Developed a brochure-style Vue.js website for students and tutors, with a booking system and forms backed by an admin portal.'
        ]
      },
      {
        title: 'CPGR’s BeHappy2BeYou',
        body: [
          'Contributed to the client and admin portals of a three-part marketing solution, focusing on UI, user experience and validation for user interactions.'
        ]
      },
      {
        title: 'Pick n Pay and Presles',
        body: [
          'At Pick n Pay, worked in a small agile team rapidly building web apps that automated day-to-day internal work. For Presles, analysed a legacy commissions monolith and documented its business rules so a business analyst could understand how it really worked.'
        ]
      }
    ],
    hue: 285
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
  hue: number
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
    hue: 28
  },
  {
    label: '03',
    company: 'Luno',
    role: 'Software Engineer',
    period: '2021 – 2023',
    title: 'Owning a product surface on my own',
    body: [
      'Sole web engineer in my pod, with technical ownership of the help centre.',
      'Integrated live chat, built the Toshi AI chatbot on ADA, and raised testing and code quality.'
    ],
    pickedUp: 'Ownership, conversational support, hiring',
    hue: 190
  },
  {
    label: '02',
    company: 'Kurtosys Systems',
    role: 'Software Engineer',
    period: '2020 – 2021',
    title: 'Financial tools for client websites',
    body: [
      'In the implementations team, building financial tools and React web components embedded in client websites, plus change requests, bug fixes and maintenance.'
    ],
    pickedUp: 'React, web components, client delivery',
    hue: 140
  },
  {
    label: '01',
    company: 'IOCO (EOH)',
    role: 'Software Engineer',
    period: '2018 – 2020',
    title: 'Learning by shipping for clients',
    body: [
      'Vue front-ends, booking systems and admin portals for a range of clients, often replacing manual processes.',
      'Also documented legacy systems so the business could understand its own rules.'
    ],
    pickedUp: 'Vue, .NET, SQL Server, working with clients',
    hue: 285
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
  'A tech-first company building internal tools or a genuinely interesting product.',
  'Remote work, with a team whose culture and values line up with mine.',
  'Room to drive projects to success — not just close tickets.'
]
