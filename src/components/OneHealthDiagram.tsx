import { useMemo } from 'react'
import type { HealthSector } from '../types'
import { localizedSector } from '../data/localized'
import { useLanguage } from '../i18n/LanguageContext'

const positions = {
  human: { x: 380, y: 94 },
  animal: { x: 165, y: 278 },
  environment: { x: 595, y: 278 },
}

/** Pin every SVG label to an LTR box so the circles, arrows and rotations keep their exact geometry. */
const svgBox = { direction: 'ltr' } as const

export function OneHealthDiagram({ sectors, selectedId, onSelect }: { sectors: HealthSector[]; selectedId: string; onSelect: (id: string) => void }) {
  const { s, t, isUrdu, language } = useLanguage()
  const label = s.visuals.oneHealth
  // Records arrive curated; the sector overlay only touches prose, so `id`, emphasis values and
  // colours, and therefore every circle and arrow below, are identical in both languages.
  const localizedSectors = useMemo(() => sectors.map((sector) => localizedSector(sector.id, language) ?? sector), [sectors, language])

  return (
    <svg viewBox="0 0 760 390" className="h-auto w-full" role="img" aria-label={label.rootAria}>
      <defs>
        <marker id="one-health-arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8Z" fill="#8BA8B7" /></marker>
        <filter id="one-health-glow" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="3" stdDeviation="8" floodColor="#138A83" floodOpacity=".18" /></filter>
      </defs>
      <circle cx="380" cy="208" r="160" fill="#138A83" fillOpacity=".035" stroke="#138A83" strokeOpacity=".12" strokeDasharray="3 8" />
      <g fill="none" stroke="#8BA8B7" strokeWidth="1.5" strokeDasharray="5 7" markerEnd="url(#one-health-arrow)">
        <path d="M340 130 Q226 138 212 221" className="flow-line" />
        <path d="M233 315 Q370 380 527 315" className="flow-line" />
        <path d="M548 221 Q534 138 420 130" className="flow-line" />
      </g>
      <g fill="#718998" fontSize="9" fontWeight="600" letterSpacing={isUrdu ? 0 : 0.4}>
        <text x="190" y="157" transform="rotate(-39 190 157)" style={svgBox}>{label.edgeFood}</text>
        <text x="380" y="356" textAnchor="middle" style={svgBox}>{label.edgeWater}</text>
        <text x="566" y="157" transform="rotate(39 566 157)" textAnchor="end" style={svgBox}>{label.edgeEcosystem}</text>
      </g>
      {localizedSectors.map((sector, index) => {
        const position = positions[sector.id as keyof typeof positions]
        const selected = selectedId === sector.id
        const colors = ['#138A83', '#6686A5', '#3D8B6D']
        const color = colors[index]
        return (
          <g
            key={sector.id}
            role="button"
            tabIndex={0}
            aria-label={t(label.selectAria, { title: sector.title })}
            aria-pressed={selected}
            onClick={() => onSelect(sector.id)}
            onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onSelect(sector.id) } }}
            className="cursor-pointer outline-none"
            filter={selected ? 'url(#one-health-glow)' : undefined}
          >
            <circle cx={position.x} cy={position.y} r={selected ? 70 : 66} fill={color} fillOpacity={selected ? '.09' : '.04'} stroke={color} strokeOpacity={selected ? '.55' : '.18'} className="pulse-ring" />
            <circle cx={position.x} cy={position.y} r="56" fill={selected ? color : '#FFFFFF'} stroke={color} strokeWidth="2" />
            {sector.id === 'human' && <g stroke={selected ? '#FFFFFF' : color} fill="none" strokeWidth="2"><circle cx={position.x} cy={position.y - 14} r="8" /><path d={`M${position.x - 16} ${position.y + 16}v-8q0-16 16-16t16 16v8`} /></g>}
            {sector.id === 'animal' && <g stroke={selected ? '#FFFFFF' : color} fill="none" strokeWidth="2"><circle cx={position.x - 10} cy={position.y - 16} r="5" /><circle cx={position.x + 10} cy={position.y - 16} r="5" /><circle cx={position.x} cy={position.y - 2} r="13" /><path d={`M${position.x - 16} ${position.y + 19}q16-13 32 0`} /></g>}
            {sector.id === 'environment' && <g stroke={selected ? '#FFFFFF' : color} fill="none" strokeWidth="2"><path d={`M${position.x} ${position.y + 21}C${position.x - 30} ${position.y + 4} ${position.x - 27} ${position.y - 18} ${position.x} ${position.y - 23}C${position.x + 27} ${position.y - 18} ${position.x + 30} ${position.y + 4} ${position.x} ${position.y + 21}Z`} /><path d={`M${position.x} ${position.y + 14}v-25`} /></g>}
            <text x={position.x} y={position.y + 38} textAnchor="middle" fill={selected ? '#FFFFFF' : color} fontSize="11" fontWeight="700" letterSpacing={isUrdu ? 0 : 0.8} style={svgBox}>{sector.shortTitle.toUpperCase()}</text>
            <text x={position.x} y={position.y + (sector.id === 'human' ? 91 : 91)} textAnchor="middle" fill="#647C8B" fontSize="9" style={svgBox}>{selected ? label.selected : label.selectToExplore}</text>
          </g>
        )
      })}
      <text x="380" y="28" textAnchor="middle" fill="#16324F" fontSize="11" fontWeight="700" letterSpacing={isUrdu ? 0 : 1.4} style={svgBox}>{label.header}</text>
      <text x="380" y="382" textAnchor="middle" fill="#7A909D" fontSize="9" style={svgBox}>{label.footnote}</text>
    </svg>
  )
}
