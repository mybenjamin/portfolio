/**
 * The voice-over: a narrator telling Yusuf's story as the page scrolls.
 *
 * Each clip belongs to a section of the home page (the element with
 * data-narrate="<id>"). It plays once, the first time that section reaches
 * the middle of the screen. The lines double as the captions, timed by
 * length across the clip, so keep one sentence per line.
 *
 * The audio lives in public/narration/<id>.m4a and is generated from these
 * lines by scripts/narration.ts. Change a line, then run:
 *   node scripts/narration.ts           (every clip)
 *   node scripts/narration.ts luno      (just one)
 */
export interface NarrationClip {
  id: string
  lines: string[]
}

export const narration: NarrationClip[] = [
  {
    id: 'hero',
    lines: [
      'This is Yusuf Benjamin.',
      'A software engineer in Cape Town, who builds fast, accessible front-ends for products people use every day.',
      'Keep scrolling, and I’ll tell you how he got here.'
    ]
  },
  {
    id: 'span',
    lines: [
      'The story so far covers eight years.',
      'Vue, Nuxt, Angular and TypeScript.',
      'A checkout for one point seven million shoppers, a crypto help centre, an AI support chatbot, and a pile of spreadsheets that no longer exist.'
    ]
  },
  {
    id: 'work',
    lines: [
      'First, the work he’s proudest of.',
      'Three case studies, newest first.',
      'Each one starts with what the team needed, and ends with the part Yusuf built.'
    ]
  },
  {
    id: 'what',
    lines: [
      'Yusuf likes to own a feature from end to end.',
      'Understand the problem, shape the interface, build the API behind it, and keep watching once it’s live.',
      'Performance, accessibility, and full stack delivery are the three things he won’t compromise on.'
    ]
  },
  {
    id: 'ai',
    lines: [
      'These days, he doesn’t work alone.',
      'Yusuf pairs with Claude, an AI model, to explore ideas, draft code and review changes.',
      'But the judgement, and the final call, stay with him.'
    ]
  },
  {
    id: 'ioco',
    lines: [
      'So how did he get here?',
      'It started in twenty eighteen, at IOCO, in consulting.',
      'Booking systems, admin portals, and tools that replaced paper and spreadsheets for client after client.',
      'It’s where he learned to ship for people who aren’t engineers.'
    ]
  },
  {
    id: 'kurtosys',
    lines: [
      'In twenty twenty, he moved to Kurtosys.',
      'There he built financial tools as React web components, which clients embedded in their own websites.'
    ]
  },
  {
    id: 'luno',
    lines: [
      'Then came Luno, a global crypto platform.',
      'As the only web engineer in his pod, Yusuf owned the help centre.',
      'He brought in live chat, and built Toshi, an AI support chatbot.'
    ]
  },
  {
    id: 'superbalist',
    lines: [
      'And now, Superbalist, one of South Africa’s largest online fashion stores.',
      'Yusuf builds checkout, returns and sign-in for about one point seven million active users, on the storefront and on the backend behind it.'
    ]
  },
  {
    id: 'toolkit',
    lines: [
      'Along the way, he packed a toolkit.',
      'Vue and Nuxt at the front, Node and NestJS behind, and TypeScript holding it all together.'
    ]
  },
  {
    id: 'contact',
    lines: [
      'That’s the story so far.',
      'Yusuf is open to remote frontend and full stack roles.',
      'If you’re building something people rely on, the next chapter could be yours.'
    ]
  }
]
