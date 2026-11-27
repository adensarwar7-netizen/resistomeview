import type { RoviState } from '../components/Rovi'
import type { ViewMode } from '../types'
import { featuredCase } from '../data/cases'

export interface GuidanceAction {
  type: 'navigate' | 'view-mode'
  to?: string
  mode?: ViewMode
}

export interface GuidanceStep {
  id: string
  /** `data-rovi` identifier of the component this step explains. */
  target: string
  instruction: string
  detail?: string
  rovi: RoviState
  /** Performed only when the visitor explicitly chooses Next. */
  action?: GuidanceAction
  nextLabel?: string
}

export interface GuidanceTour {
  id: string
  /** Route prefix that offers this tour. */
  route: string
  title: string
  introduction: string
  steps: GuidanceStep[]
}

export const guidanceTours: GuidanceTour[] = [
  {
    id: 'home',
    route: '/dashboard',
    title: 'Start here',
    introduction: 'A short walk through the four ways into ResistomeView.',
    steps: [
      {
        id: 'home-question',
        target: 'home-question',
        instruction: 'This page always starts with one question: what would you like to explore today?',
        detail: 'Pick any entry point. You can return here at any time with Home.',
        rovi: 'greeting',
      },
      {
        id: 'home-entry-microbes',
        target: 'home-entry-microbes',
        instruction: 'Discover Microbes opens real-world case studies.',
        detail: 'Each case links genes, mechanisms, and One Health context.',
        rovi: 'pointing',
        nextLabel: 'Next',
      },
      {
        id: 'home-entry-resistance',
        target: 'home-entry-resistance',
        instruction: 'Explore Resistance opens the gene library, written in plain language first.',
        rovi: 'pointing',
      },
      {
        id: 'home-entry-mechanisms',
        target: 'home-entry-mechanisms',
        instruction: 'Understand Molecular Mechanisms shows how microbes survive antibiotics, step by step.',
        rovi: 'pointing',
      },
      {
        id: 'home-entry-onehealth',
        target: 'home-entry-onehealth',
        instruction: 'Discover One Health connects human, animal, and environmental surveillance.',
        rovi: 'pointing',
      },
      {
        id: 'home-view-switch',
        target: 'app-view-switch',
        instruction: 'Use this switch whenever you want the scientific detail instead of the simple view.',
        detail: 'Your choice is remembered for this workspace only.',
        rovi: 'explaining',
      },
      {
        id: 'home-advanced',
        target: 'home-advanced',
        instruction: 'Charts, indices, and metadata stay available here under Advanced analysis.',
        rovi: 'observing',
      },
      {
        id: 'home-done',
        target: 'home-question',
        instruction: 'That is the whole tour. Choose an entry point, or press Guide me again later.',
        rovi: 'celebrating',
        nextLabel: 'Finish',
      },
    ],
  },
  {
    id: 'explorer',
    route: '/explorer',
    title: 'Explore a case study',
    introduction: 'Find a case, then follow its layers of evidence.',
    steps: [
      {
        id: 'explorer-search',
        target: 'explorer-search',
        instruction: 'Search or filter by theme to narrow the case list.',
        rovi: 'pointing',
      },
      {
        id: 'explorer-cases',
        target: 'explorer-cases',
        instruction: 'Each card is one real-world scenario. Quick view previews it here.',
        rovi: 'explaining',
      },
      {
        id: 'explorer-markers',
        target: 'explorer-markers',
        instruction: 'These are the resistance genes mentioned across the cases.',
        detail: 'Selecting one opens its marker detail.',
        rovi: 'observing',
      },
      {
        id: 'explorer-open',
        target: 'explorer-cases',
        instruction: 'Open a full analysis when you are ready for the guided case activity.',
        rovi: 'walking',
        action: { type: 'navigate', to: `/explorer/case/${featuredCase.id}` },
        nextLabel: 'Open a case',
      },
    ],
  },
  {
    id: 'case',
    route: '/explorer/case/',
    title: 'Work through this case',
    introduction: 'A sequential reading of one case, from finding to interpretation limits.',
    steps: [
      {
        id: 'case-summary',
        target: 'case-summary',
        instruction: 'Start with what was found, in which organism, and which medicines were involved.',
        rovi: 'greeting',
      },
      {
        id: 'case-explanation',
        target: 'case-explanation',
        instruction: 'This is the plain explanation of the result.',
        detail: 'Scientific detail is available in the disclosure below it.',
        rovi: 'explaining',
      },
      {
        id: 'case-mismatch',
        target: 'case-mismatch',
        instruction: 'Here is what to make of it when genetic findings and laboratory results do not match.',
        rovi: 'thinking',
      },
      {
        id: 'case-onehealth',
        target: 'case-onehealth',
        instruction: 'The One Health lens shows where similar findings appear.',
        detail: 'These links are illustrative, not proof of transmission.',
        rovi: 'observing',
      },
      {
        id: 'case-genes',
        target: 'case-genes',
        instruction: 'Open any gene marker named in this case.',
        rovi: 'pointing',
      },
      {
        id: 'case-evidence',
        target: 'case-evidence',
        instruction: 'Every claim keeps its references and its interpretation limits visible.',
        rovi: 'explaining',
      },
      {
        id: 'case-notes',
        target: 'case-notes',
        instruction: 'Write a private note; it is stored only in this browser workspace.',
        rovi: 'idle',
      },
      {
        id: 'case-done',
        target: 'case-summary',
        instruction: 'You have seen the full case. Save it, or continue to a related mechanism.',
        rovi: 'celebrating',
        nextLabel: 'Finish',
      },
    ],
  },
  {
    id: 'genes',
    route: '/genes',
    title: 'Use the gene library',
    introduction: 'Search markers, then read them at the level you need.',
    steps: [
      {
        id: 'genes-search',
        target: 'genes-search',
        instruction: 'Type a gene name, family, or antibiotic class. The address bar updates as you type.',
        rovi: 'pointing',
      },
      {
        id: 'genes-filters',
        target: 'genes-filters',
        instruction: 'Narrow by category or family; the count below shows how many markers remain.',
        rovi: 'explaining',
      },
      {
        id: 'genes-results',
        target: 'genes-results',
        instruction: 'Select a marker to read its function, mechanism, and limits.',
        rovi: 'observing',
      },
      {
        id: 'genes-evidence',
        target: 'genes-evidence',
        instruction: 'This panel explains the three levels of evidence used across the library.',
        rovi: 'explaining',
      },
    ],
  },
  {
    id: 'mechanisms',
    route: '/mechanisms',
    title: 'Follow a mechanism',
    introduction: 'Six survival strategies, each shown as an animated sequence.',
    steps: [
      {
        id: 'mechanism-list',
        target: 'mechanism-list',
        instruction: 'Choose one of the six mechanisms.',
        rovi: 'pointing',
      },
      {
        id: 'mechanism-diagram',
        target: 'mechanism-diagram',
        instruction: 'The diagram shows the mechanism in motion.',
        detail: 'Animation can be paused from the motion control in the header.',
        rovi: 'observing',
      },
      {
        id: 'mechanism-steps',
        target: 'mechanism-steps',
        instruction: 'Step through the sequence one stage at a time.',
        rovi: 'walking',
      },
      {
        id: 'mechanism-explanation',
        target: 'mechanism-explanation',
        instruction: 'Each step has a written explanation beside it.',
        rovi: 'explaining',
      },
      {
        id: 'mechanism-markers',
        target: 'mechanism-markers',
        instruction: 'These example markers use this mechanism. Open one to see its detail.',
        rovi: 'pointing',
      },
    ],
  },
  {
    id: 'one-health',
    route: '/one-health',
    title: 'Compare the three sectors',
    introduction: 'Human, animal, and environmental surveillance side by side.',
    steps: [
      {
        id: 'onehealth-map',
        target: 'onehealth-map',
        instruction: 'Select a sector on the map or with the buttons below it.',
        rovi: 'pointing',
      },
      {
        id: 'onehealth-detail',
        target: 'onehealth-detail',
        instruction: 'The panel updates with that sector\u2019s surveillance concepts and examples.',
        rovi: 'explaining',
      },
      {
        id: 'onehealth-radar',
        target: 'onehealth-radar',
        instruction: 'These teaching indices compare emphasis only. They are not measured prevalence.',
        rovi: 'observing',
      },
    ],
  },
  {
    id: 'stewardship',
    route: '/stewardship',
    title: 'Read stewardship carefully',
    introduction: 'Classification, principles, and how susceptibility results are worded.',
    steps: [
      {
        id: 'stewardship-aware',
        target: 'stewardship-aware',
        instruction: 'AWaRe groups antibiotics by how carefully they should be used.',
        detail: 'The group is not an indication for any individual patient.',
        rovi: 'explaining',
      },
      {
        id: 'stewardship-principles',
        target: 'stewardship-principles',
        instruction: 'Stewardship is a system of decisions, not one choice.',
        rovi: 'observing',
      },
      {
        id: 'stewardship-mic',
        target: 'stewardship-mic',
        instruction: 'This simulated MIC explorer shows how a result is worded, using teaching values only.',
        rovi: 'thinking',
      },
    ],
  },
  {
    id: 'references',
    route: '/references',
    title: 'Check the sources',
    introduction: 'Where every claim in this application comes from.',
    steps: [
      {
        id: 'references-search',
        target: 'references-search',
        instruction: 'Search the source list; the address bar keeps your query.',
        rovi: 'pointing',
      },
      {
        id: 'references-list',
        target: 'references-list',
        instruction: 'Each entry shows its organisation, review date, and verification status.',
        rovi: 'explaining',
      },
      {
        id: 'references-about',
        target: 'references-about',
        instruction: 'This section states what the application is, and what it is not.',
        rovi: 'idle',
      },
    ],
  },
]

/** Returns the tour offered for a location, or null when the route has none. */
export function tourForPathname(pathname: string): GuidanceTour | null {
  let best: GuidanceTour | null = null
  for (const tour of guidanceTours) {
    if (!pathname.startsWith(tour.route)) continue
    if (!best || tour.route.length > best.route.length) best = tour
  }
  return best
}

export function tourById(id: string): GuidanceTour | undefined {
  return guidanceTours.find((tour) => tour.id === id)
}

/** Tours that a visitor can start from anywhere, used by the global Guide me control. */
export function validateTours(tours: GuidanceTour[]): string[] {
  const problems: string[] = []
  const stepIds = new Set<string>()
  for (const tour of tours) {
    if (!tour.id || !tour.route.startsWith('/') || tour.steps.length === 0) problems.push(`Tour ${tour.id} is incomplete`)
    for (const step of tour.steps) {
      const key = `${tour.id}:${step.id}`
      if (stepIds.has(key)) problems.push(`Duplicate step ${key}`)
      stepIds.add(key)
      if (!step.target) problems.push(`Step ${key} has no target`)
      if (!step.instruction) problems.push(`Step ${key} has no instruction`)
      if (step.action?.type === 'navigate' && !step.action.to?.startsWith('/')) problems.push(`Step ${key} has an invalid navigation target`)
    }
  }
  return problems
}
