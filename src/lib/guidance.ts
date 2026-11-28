import type { RoviState } from '../components/Rovi'
import type { Language } from '../types'
import { featuredCase } from '../data/cases'
import { DEFAULT_LANGUAGE, localizeWith } from '../i18n/core'
import { tourUr } from '../data/ur/guidance'

export interface GuidanceAction {
  type: 'navigate'
  to?: string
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
  /** Route this step belongs to. Multi-route tours navigate here when the step opens. */
  route?: string
}

export interface GuidanceTour {
  id: string
  /** Route prefix that offers this tour. */
  route: string
  title: string
  introduction: string
  steps: GuidanceStep[]
  /** Presenter: ROVI is the in-app robot helper, NOVA leads the demo experience. */
  character?: 'rovi' | 'nova'
  /** The tour spans several routes, so a route change must not end it. */
  multiRoute?: boolean
  /** Started from Demo Mode only, never offered as a per-page tour. */
  demo?: boolean
}

type GuidanceTransitionIntent = 'next' | 'previous' | 'skip'
type GuidanceKeyboardCommand = 'next' | 'previous' | 'close'

export function guidanceTransition(steps: GuidanceStep[], stepIndex: number, intent: GuidanceTransitionIntent): { index: number | null; action?: GuidanceAction } {
  if (intent === 'previous') return { index: Math.max(0, stepIndex - 1) }
  const nextIndex = stepIndex + 1
  return {
    index: nextIndex < steps.length ? nextIndex : null,
    action: intent === 'next' ? steps[stepIndex]?.action : undefined,
  }
}

export function canAutoAdvanceGuidanceStep(step: GuidanceStep | undefined): boolean {
  return Boolean(step && !step.action)
}

export function guidanceKeyboardAction(key: string, isUrdu: boolean, paused = false): GuidanceKeyboardCommand | null {
  if (key === 'Escape') return 'close'
  if (paused) return null
  if (key === 'Enter') return 'next'
  if (key === 'ArrowRight') return isUrdu ? 'previous' : 'next'
  if (key === 'ArrowLeft') return isUrdu ? 'next' : 'previous'
  return null
}

export function isInteractiveGuidanceTarget(target: EventTarget | null): boolean {
  if (!target || typeof (target as HTMLElement).tagName !== 'string') return false
  const element = target as HTMLElement
  return element.isContentEditable
    || ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON', 'A'].includes(element.tagName)
    || element.getAttribute('role') === 'button'
    || element.getAttribute('role') === 'textbox'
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
  {
    id: 'demo-guided',
    route: '/dashboard',
    title: 'Nova guided tour',
    introduction: 'A guided walk through the real application, led by Nova.',
    character: 'nova',
    multiRoute: true,
    demo: true,
    steps: [
      {
        id: 'demo-welcome',
        target: 'home-question',
        route: '/dashboard',
        instruction: 'Hello, I am Nova. I explore the small things that shape big questions about resistance.',
        detail: 'ResistomeView connects antimicrobial resistance, molecular mechanisms, and One Health in one educational workspace.',
        rovi: 'greeting',
      },
      {
        id: 'demo-purpose',
        target: 'home-question',
        route: '/dashboard',
        instruction: 'Everything you see is teaching material with its sources attached, not a clinical decision tool.',
        rovi: 'explaining',
      },
      {
        id: 'demo-entry-microbes',
        target: 'home-entry-microbes',
        route: '/dashboard',
        instruction: 'Start from a question. Discover Microbes opens real educational case studies.',
        rovi: 'pointing',
      },
      {
        id: 'demo-entry-resistance',
        target: 'home-entry-resistance',
        route: '/dashboard',
        instruction: 'Explore Resistance opens the gene library, written in plain language first.',
        rovi: 'pointing',
      },
      {
        id: 'demo-view-switch',
        target: 'app-view-switch',
        route: '/dashboard',
        instruction: 'Two levels of detail live on every screen. Switch to Scientific whenever you want the deeper layer.',
        detail: 'Your choice is remembered for this workspace only.',
        rovi: 'explaining',
      },
      {
        id: 'demo-case-summary',
        target: 'case-summary',
        route: '/explorer/case/esbl',
        instruction: 'This is a real case in the application: ESBL mediated beta-lactam resistance.',
        detail: 'Read the summary, then open the parts that interest you. Nothing here is locked.',
        rovi: 'thinking',
      },
      {
        id: 'demo-case-explanation',
        target: 'case-explanation',
        route: '/explorer/case/esbl',
        instruction: 'The explanation panel translates the same finding into plain language and into scientific detail.',
        rovi: 'explaining',
      },
      {
        id: 'demo-case-mismatch',
        target: 'case-mismatch',
        route: '/explorer/case/esbl',
        instruction: 'This panel is the honest one: it shows where a gene, its expression, and a measured result can disagree.',
        rovi: 'observing',
      },
      {
        id: 'demo-genes-results',
        target: 'genes-results',
        route: '/genes',
        instruction: 'The gene library lists resistance markers with the mechanism each one may encode.',
        rovi: 'pointing',
      },
      {
        id: 'demo-genes-evidence',
        target: 'genes-evidence',
        route: '/genes',
        instruction: 'Detecting a gene shows potential. It does not by itself prove a resistant phenotype in a patient.',
        detail: 'That distinction is repeated wherever markers are listed, on purpose.',
        rovi: 'explaining',
      },
      {
        id: 'demo-mechanism-list',
        target: 'mechanism-list',
        route: '/mechanisms',
        instruction: 'Choose a mechanism, for example enzymatic inactivation, an efflux pump, or a modified target site.',
        rovi: 'thinking',
      },
      {
        id: 'demo-mechanism-diagram',
        target: 'mechanism-diagram',
        route: '/mechanisms',
        instruction: 'The diagram is the same one used across the application. Select a numbered part to read what it does.',
        rovi: 'pointing',
      },
      {
        id: 'demo-mechanism-steps',
        target: 'mechanism-steps',
        route: '/mechanisms',
        instruction: 'Step through the sequence at your own pace. The steps describe a mechanism, not a treatment.',
        rovi: 'explaining',
      },
      {
        id: 'demo-onehealth-map',
        target: 'onehealth-map',
        route: '/one-health',
        instruction: 'One Health connects people, animals, and the environment. Choose a sector to see what is monitored there.',
        rovi: 'thinking',
      },
      {
        id: 'demo-onehealth-detail',
        target: 'onehealth-detail',
        route: '/one-health',
        instruction: 'Shared detections describe a connected resistome. They are illustrative links, not proven transmission.',
        rovi: 'explaining',
      },
      {
        id: 'demo-onehealth-radar',
        target: 'onehealth-radar',
        route: '/one-health',
        instruction: 'This chart compares teaching themes between sectors. The index is simulated for learning, not measured.',
        rovi: 'observing',
      },
      {
        id: 'demo-mic',
        target: 'stewardship-mic',
        route: '/stewardship',
        instruction: 'Here an MIC and its breakpoint are shown together, so the words susceptible and resistant have a basis.',
        detail: 'Breakpoints are organism and drug specific. This explorer is a teaching simulation.',
        rovi: 'pointing',
      },
      {
        id: 'demo-references-list',
        target: 'references-list',
        route: '/references',
        instruction: 'Every claim can be traced. Open a reference to see what supports it and when it was checked.',
        rovi: 'thinking',
      },
      {
        id: 'demo-references-about',
        target: 'references-about',
        route: '/references',
        instruction: 'This section states plainly what ResistomeView is, and what it is not.',
        rovi: 'explaining',
      },
      {
        id: 'demo-complete',
        target: 'home-question',
        route: '/dashboard',
        instruction: 'You have explored the connections between resistance, molecular mechanisms, and One Health. The next discovery is yours.',
        detail: 'Continue on your own, or replay this tour from Demo Mode at any time.',
        rovi: 'celebrating',
        nextLabel: 'Finish',
      },
    ],
  },
  {
    id: 'demo-quick',
    route: '/dashboard',
    title: 'Nova quick tour',
    introduction: 'The shortest useful path through ResistomeView.',
    character: 'nova',
    multiRoute: true,
    demo: true,
    steps: [
      {
        id: 'quick-welcome',
        target: 'home-question',
        route: '/dashboard',
        instruction: 'I am Nova. Four entry points cover the whole application, and you can start anywhere.',
        rovi: 'greeting',
      },
      {
        id: 'quick-case',
        target: 'case-summary',
        route: '/explorer/case/esbl',
        instruction: 'A case study ties a resistance finding to its genes, mechanisms, and context.',
        rovi: 'pointing',
      },
      {
        id: 'quick-mechanism',
        target: 'mechanism-diagram',
        route: '/mechanisms',
        instruction: 'Mechanisms are drawn as interactive diagrams you can step through.',
        rovi: 'explaining',
      },
      {
        id: 'quick-onehealth',
        target: 'onehealth-map',
        route: '/one-health',
        instruction: 'One Health links human, animal, and environmental surveillance. Links here are illustrative.',
        rovi: 'thinking',
      },
      {
        id: 'quick-mic',
        target: 'stewardship-mic',
        route: '/stewardship',
        instruction: 'A simulated MIC explorer shows how a laboratory result is interpreted.',
        rovi: 'observing',
      },
      {
        id: 'quick-references',
        target: 'references-list',
        route: '/references',
        instruction: 'Sources are listed with their verification status, so claims stay traceable.',
        rovi: 'explaining',
      },
      {
        id: 'quick-complete',
        target: 'home-question',
        route: '/dashboard',
        instruction: 'That is the short version. Explore anything again, or take the full guided tour.',
        rovi: 'celebrating',
        nextLabel: 'Finish',
      },
    ],
  },
]

/**
 * Tours stay English at rest and gain Urdu at read time, keyed by tour `id` (see
 * `src/data/ur/guidance.ts`). Only prose is overlaid: `target`, `rovi`, `action`, `route`,
 * `character`, `multiRoute` and `demo` always come from the English record, and `steps` merge
 * position by position, so a translated tour can never gain, lose or reorder a step.
 */
export function localizedTour(tour: GuidanceTour, language: Language): GuidanceTour {
  return localizeWith(tour, tourUr[tour.id], language)
}

/** Returns the tour offered for a location, or null when the route has none. */
export function tourForPathname(pathname: string, language: Language = DEFAULT_LANGUAGE): GuidanceTour | null {
  let best: GuidanceTour | null = null
  for (const tour of guidanceTours) {
    // Demo tours belong to Demo Mode and are never offered as a per-page tour.
    if (tour.demo) continue
    if (!pathname.startsWith(tour.route)) continue
    if (!best || tour.route.length > best.route.length) best = tour
  }
  return best ? localizedTour(best, language) : null
}

export function tourById(id: string, language: Language = DEFAULT_LANGUAGE): GuidanceTour | undefined {
  const tour = guidanceTours.find((tour) => tour.id === id)
  return tour ? localizedTour(tour, language) : undefined
}

/** Tours that a visitor can start from anywhere, used by the global Guide me control. */
export function validateTours(tours: GuidanceTour[]): string[] {
  const problems: string[] = []
  const stepIds = new Set<string>()
  for (const tour of tours) {
    if (!tour.id || !tour.route.startsWith('/') || tour.steps.length === 0) problems.push(`Tour ${tour.id} is incomplete`)
    if (tour.multiRoute && tour.steps.some((step) => !step.route)) problems.push(`Tour ${tour.id} spans routes but has a step without one`)
    for (const step of tour.steps) {
      const key = `${tour.id}:${step.id}`
      if (stepIds.has(key)) problems.push(`Duplicate step ${key}`)
      stepIds.add(key)
      if (!step.target) problems.push(`Step ${key} has no target`)
      if (!step.instruction) problems.push(`Step ${key} has no instruction`)
      if (step.route !== undefined && !step.route.startsWith('/')) problems.push(`Step ${key} has an invalid route`)
      if (step.action?.type === 'navigate' && !step.action.to?.startsWith('/')) problems.push(`Step ${key} has an invalid navigation target`)
    }
  }
  return problems
}
