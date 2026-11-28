import { useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import type { Mechanism } from '../types'
import { localizedMechanism } from '../data/localized'
import { fitSvgText } from '../lib/svgText'
import { useLanguage } from '../i18n/LanguageContext'

const stepLabels = ['1', '2', '3']

/**
 * SVG geometry does not react to `dir`, so every label is pinned to an LTR text box: the node
 * keeps its anchor point and the diagram is never mirrored. Urdu text inside still shapes and
 * reads right-to-left; Latin notation (β-lactam, PBP, DHPS, AcrB) stays in its international form.
 */
const svgBox = { direction: 'ltr' } as const

interface DiagramTextProps {
  x: number
  y: number
  children: string
  fontSize: number
  fontWeight?: number
  fill: string
  textAnchor?: 'start' | 'middle' | 'end'
  maxWidth: number
  maxHeight: number
  urduX?: number
  urduY?: number
}

function DiagramText({ x, y, children: text, fontSize, fontWeight, fill, textAnchor = 'start', maxWidth, maxHeight, urduX, urduY }: DiagramTextProps) {
  const { isUrdu } = useLanguage()
  const ref = useRef<SVGTextElement>(null)
  const [fittedSize, setFittedSize] = useState(fontSize)

  useLayoutEffect(() => {
    if (!isUrdu) {
      setFittedSize(fontSize)
      return
    }
    let cancelled = false
    const fit = () => {
      const node = ref.current
      if (!node) return
      node.style.fontSize = `${fontSize}px`
      const box = node.getBBox()
      node.style.fontSize = ''
      if (!cancelled) setFittedSize(fitSvgText({ fontSize, width: box.width, height: box.height, maxWidth, maxHeight }))
    }
    fit()
    void document.fonts.ready.then(fit)
    return () => { cancelled = true }
  }, [fontSize, isUrdu, maxHeight, maxWidth, text])

  return (
    <text
      ref={ref}
      x={isUrdu ? urduX ?? x : x}
      y={isUrdu ? urduY ?? y : y}
      textAnchor={textAnchor}
      fill={fill}
      fontSize={isUrdu ? fittedSize : fontSize}
      fontWeight={fontWeight}
      style={svgBox}
    >
      {text}
    </text>
  )
}

export function MechanismDiagram({ mechanism, activeStep, onStepChange }: { mechanism: Mechanism; activeStep: number; onStepChange: (step: number) => void }) {
  const { s, t, isUrdu, language } = useLanguage()
  const arrowId = useId().replace(/:/g, '')
  const glowId = useId().replace(/:/g, '')
  // Idempotent: a localized record merged again yields the same Urdu fields, and the diagram key,
  // colour and step count are never part of the overlay, so the drawn model cannot change.
  const m = useMemo(() => localizedMechanism(mechanism.id, language) ?? mechanism, [mechanism, language])
  const selectedColor = m.color
  const label = s.visuals.mechanism

  const stepButton = (index: number, x: number, y: number) => (
    <g
      role="button"
      tabIndex={0}
      aria-label={t(label.stepsAria, { step: index + 1, title: m.steps[index].title })}
      aria-pressed={activeStep === index}
      onClick={() => onStepChange(index)}
      onKeyDown={(event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); onStepChange(index) } }}
      className="cursor-pointer"
    >
      <circle cx={x} cy={y} r="16" fill="transparent" />
      <circle cx={x} cy={y} r="12" fill={activeStep === index ? selectedColor : '#FFFFFF'} stroke={activeStep === index ? selectedColor : '#CBD7DE'} strokeWidth="1.5" />
      <text x={x} y={y + 4} textAnchor="middle" fill={activeStep === index ? '#FFFFFF' : '#557083'} fontSize="11" fontWeight="700" style={svgBox}>{stepLabels[index]}</text>
    </g>
  )

  return (
    <div dir="ltr" tabIndex={isUrdu ? 0 : undefined} className="overflow-x-auto rounded-xl border border-slate-200 bg-[#F5F9FB]">
      <svg viewBox="0 0 760 360" className={`h-auto w-full ${isUrdu ? 'min-w-[760px] lg:min-w-0' : ''}`} role="group" aria-label={t(label.rootAria, { title: m.title })}>
        <defs>
          <marker id={`${arrowId}-arrow`} markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8Z" fill={selectedColor} /></marker>
          <filter id={`${glowId}-glow`} x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="0" stdDeviation="7" floodColor={selectedColor} floodOpacity=".28" /></filter>
          <linearGradient id={`${arrowId}-membrane`} x1="0" x2="1"><stop stopColor="#A7C1CE" /><stop offset=".5" stopColor="#6686A5" /><stop offset="1" stopColor="#A7C1CE" /></linearGradient>
        </defs>
        <rect width="760" height="360" fill="#F5F9FB" />
        <path d="M0 286 H760" stroke="#E1E9EE" />
        <text x="24" y="32" fill="#6686A5" fontSize="10" fontWeight="700" letterSpacing={isUrdu ? 0 : 1.5} style={svgBox}>{label.eyebrow}</text>
        <text x="736" y="32" textAnchor="end" fill="#8BA0AD" fontSize="10" style={svgBox}>{label.hint}</text>

        {m.diagram === 'enzyme' && (
          <g>
            <rect x="285" y="73" width="405" height="186" rx="85" fill="#E8F2F3" stroke="#9CC8C5" strokeWidth="2" />
            <rect x="300" y="88" width="375" height="156" rx="72" fill="none" stroke="#BAD9D7" />
            <DiagramText x={510} y={171} textAnchor="middle" fill="#527C7A" fontSize={13} fontWeight={600} maxWidth={380} maxHeight={34} urduX={555} urduY={165}>{label.envelope}</DiagramText>
            <DiagramText x={510} y={193} textAnchor="middle" fill="#769C9A" fontSize={11} maxWidth={300} maxHeight={28} urduX={545} urduY={201}>{label.envelopeTarget}</DiagramText>
            <path d="M505 212v43" stroke={activeStep === 2 ? selectedColor : '#A7C6C4'} strokeWidth={activeStep === 2 ? 4 : 2} />
            <rect x="480" y="252" width="50" height="25" rx="6" fill="#FFFFFF" stroke="#9CC8C5" />
            <text x="505" y="269" textAnchor="middle" fill="#527C7A" fontSize="9" style={svgBox}>{label.pbp}</text>
            <g filter={activeStep === 0 ? `url(#${glowId}-glow)` : undefined}>
              <path d="M128 165h70l18-17 18 34 18-17h62" stroke={selectedColor} strokeWidth="3" strokeLinejoin="round" />
              <path d="M204 148v34" stroke={selectedColor} strokeWidth="2" />
              <text x="207" y="117" textAnchor="middle" fill="#557083" fontSize="11" style={svgBox}>{label.betaLactam}</text>
            </g>
            <path d="M212 165h57" stroke={selectedColor} strokeWidth="2" markerEnd={`url(#${arrowId}-arrow)`} className="flow-line" />
            <g filter={activeStep === 1 ? `url(#${glowId}-glow)` : undefined}>
              <path d="m405 102 15 19-15 19-16-19Z" fill={selectedColor} fillOpacity=".18" stroke={selectedColor} strokeWidth="2" />
              <DiagramText x={405} y={163} textAnchor="middle" fill={selectedColor} fontSize={10} fontWeight={700} maxWidth={150} maxHeight={28} urduX={365} urduY={158}>{label.betaLactamase}</DiagramText>
            </g>
            <path d="M404 124 Q370 145 340 159" stroke={selectedColor} strokeWidth="2" markerEnd={`url(#${arrowId}-arrow)`} className="flow-line" />
            <path d="M293 151 276 145 283 169 300 161" fill={selectedColor} fillOpacity=".15" stroke={selectedColor} />
            <text x="232" y="204" textAnchor="middle" fill="#768D9A" fontSize="10" style={svgBox}>{label.hydrolyzedDrug}</text>
            {stepButton(0, 151, 89)}
            {stepButton(1, 430, 82)}
            {stepButton(2, 505, 308)}
          </g>
        )}

        {m.diagram === 'target' && (
          <g>
            <text x="189" y="89" textAnchor="middle" fill="#557083" fontSize="12" fontWeight="600" style={svgBox}>{label.normalTarget}</text>
            <text x="569" y="89" textAnchor="middle" fill="#557083" fontSize="12" fontWeight="600" style={svgBox}>{label.alteredTarget}</text>
            <path d="M122 180c18-42 76-42 96 0-20 42-78 42-96 0Z" fill="#DCEBF0" stroke="#8BAABB" strokeWidth="2" />
            <path d="M168 160v40" stroke="#8BAABB" strokeWidth="2" />
            <path d="M505 180c18-42 76-42 96 0-20 42-78 42-96 0Z" fill={activeStep === 1 ? '#EDF2F8' : '#DCEBF0'} stroke={selectedColor} strokeWidth={activeStep === 1 ? 3 : 2} />
            <path d="m540 158 25 20-25 24" fill="none" stroke={selectedColor} strokeWidth="3" />
            <g filter={activeStep === 0 ? `url(#${glowId}-glow)` : undefined}>
              <path d="M168 156h24l10 12v24l-10 12h-24Z" fill={selectedColor} fillOpacity=".18" stroke={selectedColor} strokeWidth="2" />
              <text x="168" y="231" textAnchor="middle" fill={selectedColor} fontSize="10" fontWeight="600" style={svgBox}>{label.antimicrobial}</text>
            </g>
            <path d="M294 180h118" stroke={selectedColor} strokeWidth="2" markerEnd={`url(#${arrowId}-arrow)`} className="flow-line" />
            <path d="M418 204c-8 25 14 43 30 32" stroke={selectedColor} strokeWidth="2" strokeDasharray="4 4" />
            <text x="440" y="254" fill="#768D9A" fontSize="10" style={svgBox}>{label.bindingReduced}</text>
            <circle cx="410" cy="233" r="10" fill="#C94C4C" fillOpacity=".12" stroke="#C94C4C" />
            <path d="m405 228 10 10m0-10-10 10" stroke="#C94C4C" strokeWidth="1.8" />
            {stepButton(0, 168, 118)}
            {stepButton(1, 553, 118)}
            {stepButton(2, 677, 277)}
          </g>
        )}

        {m.diagram === 'permeability' && (
          <g>
            <DiagramText x={180} y={89} textAnchor="middle" fill="#557083" fontSize={12} fontWeight={600} maxWidth={240} maxHeight={32} urduY={77}>{label.extracellular}</DiagramText>
            <text x="571" y="89" textAnchor="middle" fill="#557083" fontSize="12" fontWeight="600" style={svgBox}>{label.periplasm}</text>
            <rect x="355" y="73" width="34" height="197" rx="14" fill={`url(#${arrowId}-membrane)`} />
            <rect x="414" y="73" width="34" height="197" rx="14" fill={`url(#${arrowId}-membrane)`} />
            <text x="401" y="299" textAnchor="middle" fill="#6686A5" fontSize="10" style={svgBox}>{label.outerMembrane}</text>
            <path d="M397 144h9v61h-9Zm0 104h9v37h-9Z" fill="#F5F9FB" />
            <path d="M223 176h91" stroke={activeStep === 1 ? selectedColor : '#A7C0CB'} strokeWidth={activeStep === 1 ? 4 : 2} markerEnd={`url(#${arrowId}-arrow)`} className="flow-line" />
            <circle cx="182" cy="176" r="11" fill={selectedColor} fillOpacity=".2" stroke={selectedColor} />
            <text x="182" y="148" textAnchor="middle" fill={selectedColor} fontSize="10" fontWeight="600" style={svgBox}>{label.drug}</text>
            <g filter={activeStep === 1 ? `url(#${glowId}-glow)` : undefined}>
              <rect x="392" y="202" width="19" height="43" rx="8" fill="#F5F9FB" stroke={activeStep === 1 ? selectedColor : '#9CB4C0'} strokeWidth="2" />
              <path d="M501 176h91" stroke={activeStep === 1 ? '#A7C0CB' : selectedColor} strokeWidth="2" markerEnd={`url(#${arrowId}-arrow)`} className="flow-line" />
            </g>
            <rect x="560" y="134" width="135" height="94" rx="20" fill="#E8F2F3" stroke="#B4D4D2" />
            <text x="627" y="184" textAnchor="middle" fill="#527C7A" fontSize="11" style={svgBox}>{label.intracellularTarget}</text>
            <path d="M458 215h72" stroke="#C5D3DA" strokeDasharray="3 5" />
            <circle cx="494" cy="215" r="5" fill="#A7C0CB" />
            {stepButton(0, 182, 99)}
            {stepButton(1, 401, 124)}
            {stepButton(2, 643, 263)}
          </g>
        )}

        {m.diagram === 'efflux' && (
          <g>
            <rect x="274" y="73" width="422" height="190" rx="78" fill="#EEF3F8" stroke="#AFC4D3" strokeWidth="2" />
            <rect x="294" y="93" width="382" height="150" rx="61" fill="#E4EDF5" stroke="#C5D5E1" />
            <text x="505" y="276" textAnchor="middle" fill="#6686A5" fontSize="10" style={svgBox}>{label.cytoplasm}</text>
            <path d="M347 76q-35 95 0 190" stroke="#AFC4D3" strokeWidth="3" />
            <path d="M605 76q35 95 0 190" stroke="#AFC4D3" strokeWidth="3" />
            <g filter={activeStep === 1 ? `url(#${glowId}-glow)` : undefined}>
              <path d="M335 123h42v115h-42q-22-57 0-115Z" fill={selectedColor} fillOpacity=".2" stroke={selectedColor} strokeWidth="2.5" />
              <path d="M348 145v72" stroke={selectedColor} strokeWidth="3" />
              <text x="332" y="185" textAnchor="middle" fill={selectedColor} fontSize="10" fontWeight="700" style={svgBox}>{label.acrB}</text>
            </g>
            <circle cx="233" cy="178" r="12" fill={selectedColor} fillOpacity=".2" stroke={selectedColor} />
            <path d="M246 178h71" stroke={selectedColor} strokeWidth="2.5" markerEnd={`url(#${arrowId}-arrow)`} className="flow-line" />
            <circle cx="435" cy="151" r="9" fill={selectedColor} fillOpacity=".18" stroke={selectedColor} />
            <path d="M431 146 Q306 102 197 143" stroke={selectedColor} strokeWidth="2.5" markerEnd={`url(#${arrowId}-arrow)`} className="flow-line" />
            <circle cx="181" cy="146" r="11" fill={selectedColor} fillOpacity=".25" stroke={selectedColor} />
            <text x="181" y="110" textAnchor="middle" fill={selectedColor} fontSize="10" fontWeight="600" style={svgBox}>{label.exported}</text>
            <text x="237" y="222" textAnchor="middle" fill="#768D9A" fontSize="10" style={svgBox}>{label.reducedIntracellular}</text>
            {stepButton(0, 233, 111)}
            {stepButton(1, 311, 112)}
            {stepButton(2, 161, 270)}
          </g>
        )}

        {m.diagram === 'bypass' && (
          <g>
            <rect x="74" y="128" width="116" height="74" rx="12" fill="#E4EDF5" stroke="#AFC4D3" />
            <rect x="322" y="128" width="116" height="74" rx="12" fill="#E4EDF5" stroke="#AFC4D3" />
            <rect x="570" y="128" width="116" height="74" rx="12" fill="#E8F2F3" stroke="#9CC8C5" />
            <text x="132" y="160" textAnchor="middle" fill="#557083" fontSize="11" style={svgBox}>{label.substrate}</text>
            <text x="380" y="160" textAnchor="middle" fill="#557083" fontSize="11" style={svgBox}>{label.folateProduct}</text>
            <text x="628" y="160" textAnchor="middle" fill="#527C7A" fontSize="11" style={svgBox}>{label.growthContinues}</text>
            <path d="M190 165h88" stroke={selectedColor} strokeWidth="2" markerEnd={`url(#${arrowId}-arrow)`} />
            <path d="M438 165h88" stroke={selectedColor} strokeWidth="2" markerEnd={`url(#${arrowId}-arrow)`} />
            <g filter={activeStep === 0 ? `url(#${glowId}-glow)` : undefined}>
              <rect x="246" y="133" width="39" height="64" rx="10" fill="#FFFFFF" stroke="#6686A5" />
              <text x="266" y="172" textAnchor="middle" fill="#557083" fontSize="10" style={svgBox}>{label.dhps}</text>
            </g>
            <circle cx="277" cy="106" r="15" fill="#C94C4C" fillOpacity=".12" stroke="#C94C4C" />
            <path d="m270 99 14 14m0-14-14 14" stroke="#C94C4C" strokeWidth="2" />
            <path d="M265 197v60q0 23 23 23h276q23 0 23-23v-37" fill="none" stroke={selectedColor} strokeWidth="2.5" markerEnd={`url(#${arrowId}-arrow)`} className="flow-line" />
            <rect x="377" y="245" width="70" height="38" rx="9" fill="#FFFFFF" stroke={selectedColor} />
            <text x="412" y="269" textAnchor="middle" fill={selectedColor} fontSize="10" fontWeight="600" style={svgBox}>{label.resistantEnzyme}</text>
            <text x="392" y="92" textAnchor="middle" fill="#768D9A" fontSize="10" style={svgBox}>{label.insensitiveEnzyme}</text>
            {stepButton(0, 266, 114)}
            {stepButton(1, 277, 226)}
            {stepButton(2, 628, 236)}
          </g>
        )}

        {m.diagram === 'biofilm' && (
          <g>
            <rect x="87" y="261" width="586" height="27" rx="7" fill="#DCE9E5" stroke="#A8C7BA" />
            <text x="380" y="321" textAnchor="middle" fill="#66877A" fontSize="10" style={svgBox}>{label.surfaceCommunity}</text>
            <ellipse cx="380" cy="196" rx="251" ry="92" fill={selectedColor} fillOpacity=".07" stroke={selectedColor} strokeOpacity=".2" strokeDasharray="5 7" className="pulse-ring" />
            {[[184, 182], [248, 236], [260, 142], [333, 198], [387, 124], [443, 202], [513, 151], [558, 225], [376, 254]].map(([x, y], index) => (
              <g key={index}>
                <circle cx={x} cy={y} r="24" fill="#D8ECE3" stroke="#77AF99" strokeWidth="1.6" />
                <circle cx={x - 6} cy={y + 2} r="3" fill="#77AF99" fillOpacity=".6" />
                <circle cx={x + 7} cy={y - 5} r="3" fill="#77AF99" fillOpacity=".6" />
              </g>
            ))}
            <g stroke="#A8C7BA" strokeOpacity=".8">
              <path d="M184 182 248 236 260 142 333 198 387 124 443 202 513 151 558 225M248 236l128-38 89-22M260 142l73 56 107-18" />
            </g>
            <circle cx="94" cy="90" r="12" fill="#D69B36" fillOpacity=".2" stroke="#D69B36" />
            <path d="M109 92h51" stroke="#D69B36" strokeWidth="2" markerEnd={`url(#${arrowId}-arrow)`} />
            <circle cx="202" cy="96" r="10" fill="#D69B36" fillOpacity=".12" stroke="#D69B36" />
            <circle cx="264" cy="99" r="7" fill="#D69B36" fillOpacity=".08" stroke="#D69B36" />
            <text x="92" y="66" fill="#9A7435" fontSize="10" style={svgBox}>{label.antimicrobial}</text>
            <text x="380" y="75" textAnchor="middle" fill="#557083" fontSize="11" style={svgBox}>{label.variableGradients}</text>
            {stepButton(0, 151, 254)}
            {stepButton(1, 380, 88)}
            {stepButton(2, 671, 181)}
          </g>
        )}
      </svg>
    </div>
  )
}
