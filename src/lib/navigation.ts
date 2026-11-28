import { BookOpen, BookOpenText, Dna, FlaskConical, Globe2, LayoutDashboard, Library, Microscope, ShieldCheck, TrendingUp } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'
import type { Dictionary } from '../i18n/en'
import type { WorkspaceHistoryEntry } from '../types'

export interface NavItem {
  path: string
  simple: string
  scientific: string
  icon: typeof LayoutDashboard
}

export interface NavGroup {
  id: string
  simple: string
  scientific: string
  items: NavItem[]
}

/** Labels come from the active dictionary, so the navigation rebuilds when the language changes. */
export function useNavGroups(): NavGroup[] {
  const { s } = useLanguage()
  return [
    {
      id: 'explore',
      simple: s.nav.exploreGroup,
      scientific: s.nav.exploreGroupScientific,
      items: [
        { path: '/dashboard', simple: s.nav.home, scientific: s.nav.overview, icon: LayoutDashboard },
        { path: '/develop', simple: s.nav.develop, scientific: s.nav.developScientific, icon: TrendingUp },
        { path: '/investigation', simple: s.nav.investigationSimple, scientific: s.nav.investigation, icon: FlaskConical },
        { path: '/explorer', simple: s.nav.discoverMicrobes, scientific: s.nav.amrExplorer, icon: Microscope },
        { path: '/genes', simple: s.nav.exploreResistance, scientific: s.nav.geneLibrary, icon: Library },
        { path: '/mechanisms', simple: s.nav.mechanisms, scientific: s.nav.mechanismsScientific, icon: Dna },
        { path: '/one-health', simple: s.nav.oneHealth, scientific: s.nav.oneHealthScientific, icon: Globe2 },
      ],
    },
    {
      id: 'library',
      simple: s.nav.libraryGroup,
      scientific: s.nav.libraryGroupScientific,
      items: [
        { path: '/glossary', simple: s.nav.glossary, scientific: s.nav.glossaryScientific, icon: BookOpenText },
        { path: '/stewardship', simple: s.nav.stewardship, scientific: s.nav.stewardshipScientific, icon: ShieldCheck },
        { path: '/references', simple: s.nav.references, scientific: s.nav.referencesScientific, icon: BookOpen },
      ],
    },
  ]
}

function titleFor(pathname: string, simple: boolean, groups: NavGroup[]): string | undefined {
  if (pathname.startsWith('/explorer/case/')) return undefined
  for (const group of groups) {
    const match = group.items.find((item) => pathname.startsWith(item.path))
    if (match) return simple ? match.simple : match.scientific
  }
  return undefined
}

/** Title of the page a route points at, resolved in the language and view level currently active. */
export function navLabel(pathname: string, simple: boolean, groups: NavGroup[], s: Dictionary): string {
  if (pathname.startsWith('/explorer/case/')) return s.nav.caseStudy
  return titleFor(pathname, simple, groups) ?? (simple ? s.meta.brand : s.nav.researchWorkspace)
}

/**
 * History rows outlive the visit that wrote them, so the title is read back off the route instead of
 * the string stored at the time; that stored snapshot only serves routes the navigation no longer knows.
 */
export function historyLabel(entry: WorkspaceHistoryEntry, simple: boolean, groups: NavGroup[], s: Dictionary): string {
  const pathname = entry.path.split('?')[0].split('#')[0]
  return titleFor(pathname, simple, groups) ?? (pathname.startsWith('/explorer/case/') ? s.nav.caseStudy : undefined) ?? entry.label ?? pathname
}
