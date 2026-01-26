import type { WelcomeMessage } from '../types'

const welcomeMessage: WelcomeMessage = {
  title: 'Build on a refined React foundation.',
  subtitle:
    'A luxury-grade starter that combines Suspense-first data fetching, feature-based structure, and precise routing so your new products launch with confidence.',
  highlights: [
    'Vite + React 19 + TypeScript',
    'TanStack Router with a centralized route tree',
    'TanStack Query with Suspense',
    'Tailwind + shadcn/ui components',
    'Bun-first tooling and scripts'
  ],
  nextSteps: [
    'Add a new feature under src/features',
    'Create a new route in src/routes and register it in src/router.tsx',
    'Connect APIs in features/<feature>/api',
    'Extend UI in src/components/ui'
  ]
}

export const homeApi = {
  getWelcome: async (): Promise<WelcomeMessage> => {
    return welcomeMessage
  }
}
