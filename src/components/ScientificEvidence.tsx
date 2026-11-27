import { BookOpen, ExternalLink, Info } from 'lucide-react'
import type { EvidenceClassification, EvidenceMetadata, Reference } from '../types'
import { referenceById } from '../data/references'
import { Badge } from './Logo'

const classificationLabels: Record<EvidenceClassification, string> = {
  established: 'Established background',
  'context-dependent': 'Context-dependent',
  illustrative: 'Illustrative example',
  unverified: 'Unverified',
}

const classificationTones: Record<EvidenceClassification, 'teal' | 'blue' | 'amber' | 'neutral'> = {
  established: 'teal',
  'context-dependent': 'blue',
  illustrative: 'amber',
  unverified: 'neutral',
}

function referenceDetail(reference: Reference) {
  const details = [reference.authors, reference.year, reference.version && `Version ${reference.version}`].filter(Boolean)
  return details.join(' · ')
}

export function ScientificEvidence({ evidence, compact = false }: { evidence: EvidenceMetadata; compact?: boolean }) {
  const linkedReferences = evidence.referenceIds.map((id) => referenceById[id]).filter((reference): reference is Reference => Boolean(reference))

  return (
    <section className={`${compact ? 'border-t border-slate-200 pt-4' : 'rounded-xl border border-slate-200 bg-white p-4 sm:p-5'}`} aria-label="Scientific evidence and limitations">
      <div className="mb-3 flex flex-wrap items-center gap-2">
        <Badge tone={classificationTones[evidence.classification]}><BookOpen size={12} /> {classificationLabels[evidence.classification]}</Badge>
        <span className="text-[10px] text-slate-500">Claim-level references and limits</span>
      </div>
      {linkedReferences.length > 0 && (
        <div className="space-y-2">
          {linkedReferences.map((reference) => (
            <a key={reference.id} href={reference.url} target="_blank" rel="noreferrer noopener" className="group flex items-start justify-between gap-3 rounded-lg border border-slate-200 bg-[#F8FAFC] p-3 transition hover:border-[#138A83]/40 hover:bg-teal-50/30">
              <div className="min-w-0">
                <div className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#6686A5]">{reference.organization}</div>
                <div className="mt-1 text-xs font-medium leading-5 text-[#16324F] group-hover:text-[#138A83]">{reference.title}</div>
                {referenceDetail(reference) && <div className="mt-1 text-[10px] text-slate-500">{referenceDetail(reference)}</div>}
                <div className="mt-1 text-[9px] leading-4 text-slate-400">Reviewed {reference.reviewedAt} · {reference.verificationStatus.replaceAll('-', ' ')}</div>
              </div>
              <ExternalLink size={13} className="mt-1 shrink-0 text-slate-400 group-hover:text-[#138A83]" />
            </a>
          ))}
        </div>
      )}
      {evidence.limitations.length > 0 && (
        <div className="mt-3 flex gap-2.5 rounded-lg bg-amber-50/70 p-3 text-[11px] leading-5 text-amber-900/80">
          <Info size={14} className="mt-0.5 shrink-0 text-[#A77522]" />
          <div><strong className="font-semibold text-amber-900">Interpretation limits</strong><ul className="mt-1 list-disc space-y-1 pl-4">{evidence.limitations.map((limitation) => <li key={limitation}>{limitation}</li>)}</ul></div>
        </div>
      )}
    </section>
  )
}
