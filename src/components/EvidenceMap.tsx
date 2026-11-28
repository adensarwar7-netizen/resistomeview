import { useMemo, useState } from 'react'
import type { InvestigationConnection, InvestigationTopic } from '../types'

type Column = 'gene' | 'mechanism' | 'case' | 'sector'

const COLUMN_ORDER: Column[] = ['gene', 'mechanism', 'case', 'sector']
const COLUMN_X: Record<Column, number> = { gene: 96, mechanism: 320, case: 548, sector: 760 }
const COLUMN_WIDTH = 168
const ROW_TOP = 46
const ROW_GAP = 62

function columnOf(node: string): Column {
  return node.split(':')[0] as Column
}

/**
 * A relationship diagram over the records the topic actually names. Every edge is inspectable,
 * so the map is a way to read the evidence rather than a decoration around it.
 */
export function EvidenceMap({
  topic,
  labels,
  labelFor,
  inspected,
  onInspect,
}: {
  topic: InvestigationTopic
  labels: { columnLabel: Record<Column, string>; edge: string; level: (level: string) => string }
  labelFor: (node: string) => string
  inspected: string[]
  onInspect: (connection: InvestigationConnection) => void
}) {
  const [hovered, setHovered] = useState<string | null>(null)

  const nodes = useMemo(() => {
    const byColumn = new Map<Column, string[]>()
    for (const column of COLUMN_ORDER) byColumn.set(column, [])
    const push = (node: string) => {
      const column = columnOf(node)
      const list = byColumn.get(column)
      if (list && !list.includes(node)) list.push(node)
    }
    for (const connection of topic.connections) {
      push(connection.from)
      push(connection.to)
    }
    const position = new Map<string, { x: number; y: number }>()
    for (const column of COLUMN_ORDER) {
      byColumn.get(column)?.forEach((node, index) => {
        position.set(node, { x: COLUMN_X[column], y: ROW_TOP + index * ROW_GAP })
      })
    }
    return { position, byColumn }
  }, [topic])

  const rows = COLUMN_ORDER.reduce((tallest, column) => Math.max(tallest, nodes.byColumn.get(column)?.length ?? 0), 1)
  const height = ROW_TOP + (rows - 1) * ROW_GAP + 40

  return (
    <div data-rovi="investigation-evidence-map" className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-2">
      <svg
        viewBox={`0 0 900 ${height}`}
        width="100%"
        height={height}
        role="group"
        aria-label={labels.edge}
        className="min-w-[720px]"
      >
        {COLUMN_ORDER.filter((column) => (nodes.byColumn.get(column)?.length ?? 0) > 0).map((column) => (
          <text
            key={column}
            x={COLUMN_X[column] + COLUMN_WIDTH / 2}
            y={20}
            textAnchor="middle"
            className="fill-slate-400 text-[10px] font-semibold uppercase tracking-[0.12em]"
          >
            {labels.columnLabel[column]}
          </text>
        ))}

        {topic.connections.map((connection) => {
          const from = nodes.position.get(connection.from)
          const to = nodes.position.get(connection.to)
          if (!from || !to) return null
          const active = hovered === connection.id || inspected.includes(connection.id)
          const midX = (from.x + to.x) / 2
          const midY = (from.y + to.y) / 2
          const path = `M ${from.x + COLUMN_WIDTH / 2} ${from.y} C ${midX} ${from.y}, ${midX} ${to.y}, ${to.x - COLUMN_WIDTH / 2} ${to.y}`
          return (
            <g key={connection.id}>
              <path d={path} fill="none" stroke={active ? '#138A83' : '#CBD5E1'} strokeWidth={active ? 2.4 : 1.4} />
              <circle cx={midX} cy={midY} r={7} fill={active ? '#138A83' : '#fff'} stroke={active ? '#138A83' : '#94A3B8'} strokeWidth={1.6} />
              <circle
                cx={midX}
                cy={midY}
                r={16}
                fill="transparent"
                tabIndex={0}
                role="button"
                aria-label={`${labels.edge}: ${labelFor(connection.from)} ${connection.kind} ${labelFor(connection.to)}`}
                className="cursor-pointer outline-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#138A83]"
                onMouseEnter={() => setHovered(connection.id)}
                onMouseLeave={() => setHovered((current) => (current === connection.id ? null : current))}
                onClick={() => onInspect(connection)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault()
                    onInspect(connection)
                  }
                }}
              />
            </g>
          )
        })}

        {COLUMN_ORDER.flatMap((column) => (nodes.byColumn.get(column) ?? []).map((node) => {
          const point = nodes.position.get(node)
          if (!point) return null
          const touched = topic.connections.some((connection) => connection.from === node || connection.to === node)
          const label = labelFor(node)
          return (
            <g key={node}>
              <title>{label}</title>
              <rect
                x={point.x}
                y={point.y - 17}
                width={COLUMN_WIDTH}
                height={34}
                rx={9}
                fill={touched ? '#F0FBFA' : '#F8FAFC'}
                stroke={touched ? '#138A83' : '#CBD5E1'}
                strokeWidth={1.2}
              />
              <text
                x={point.x + COLUMN_WIDTH / 2}
                y={point.y + 4}
                textAnchor="middle"
                className="fill-[#16324F] text-[11px] font-semibold"
                style={column === 'gene' ? { direction: 'ltr' } : undefined}
              >
                {label.length > 28 ? `${label.slice(0, 27)}…` : label}
              </text>
            </g>
          )
        }))}
      </svg>
    </div>
  )
}
