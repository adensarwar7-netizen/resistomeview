import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  Radar,
  RadarChart,
  PolarAngleAxis,
  PolarGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { familyDistribution } from '../data/genes'
import { markerDistribution } from '../data/mechanisms'
import { healthSectors } from '../data/oneHealth'
import { Badge } from './Logo'

const radarColors = ['#138A83', '#6686A5', '#D69B36']
const radarData = healthSectors[0].emphasis.map((dimension, index) => ({
  dimension: dimension.label,
  ...Object.fromEntries(healthSectors.map((sector) => [sector.shortTitle, sector.emphasis[index].value])),
}))

export function DashboardCharts({
  onMechanismSelect,
  onFamilySelect,
}: {
  onMechanismSelect: (id: string) => void
  onFamilySelect: (family: string) => void
}) {
  return (
    <div className="grid gap-5 xl:grid-cols-2">
      <section className="card min-w-0 p-5 sm:p-6">
        <div className="mb-2 flex items-start justify-between gap-4">
          <div><h2 className="text-base font-semibold text-[#16324F]">Resistance mechanism distribution</h2><p className="mt-1 text-xs leading-5 text-slate-500">Representative markers in the curated mechanism set</p></div>
          <Badge tone="blue">Local dataset</Badge>
        </div>
        <div className="relative mx-auto h-[210px] max-w-md" role="img" aria-label="Donut chart showing representative marker counts by resistance mechanism">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={markerDistribution}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={62}
                outerRadius={88}
                paddingAngle={3}
                stroke="none"
                onClick={(data) => onMechanismSelect(data.id)}
                className="cursor-pointer"
              >
                {markerDistribution.map((entry) => <Cell key={entry.id} fill={entry.color} />)}
              </Pie>
              <Tooltip formatter={(value, name) => [`${value} marker${Number(value) === 1 ? '' : 's'}`, name]} />
            </PieChart>
          </ResponsiveContainer>
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center"><span className="text-2xl font-semibold text-[#16324F]">{markerDistribution.length}</span><span className="text-[10px] uppercase tracking-[0.1em] text-slate-500">Mechanisms</span></div>
        </div>
        <div className="mt-1 grid grid-cols-1 gap-x-5 gap-y-2 sm:grid-cols-2">
          {markerDistribution.map((entry) => (
            <button key={entry.id} onClick={() => onMechanismSelect(entry.id)} className="flex items-center justify-between gap-2 rounded-md px-1 py-1 text-left text-[11px] text-slate-600 transition hover:bg-slate-50 hover:text-[#16324F]">
              <span className="flex min-w-0 items-center gap-2"><span className="h-2 w-2 shrink-0 rounded-full" style={{ background: entry.color }} /><span className="truncate">{entry.name}</span></span><span className="science-mono text-[10px] text-slate-400">{entry.value}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="card min-w-0 p-5 sm:p-6">
        <div className="mb-3 flex items-start justify-between gap-4">
          <div><h2 className="text-base font-semibold text-[#16324F]">AMR gene family distribution</h2><p className="mt-1 text-xs leading-5 text-slate-500">Eight representative genes grouped by family</p></div>
          <Badge tone="teal">8 genes</Badge>
        </div>
        <div className="h-[302px] w-full" role="img" aria-label="Bar chart showing counts of reference genes by family">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={familyDistribution} margin={{ top: 8, right: 4, left: -20, bottom: 30 }}>
              <CartesianGrid strokeDasharray="3 5" vertical={false} stroke="#E7EDF1" />
              <XAxis dataKey="name" tick={{ fontSize: 9, fill: '#64798A' }} interval={0} angle={-20} textAnchor="end" height={48} axisLine={{ stroke: '#D9E2E8' }} tickLine={false} />
              <YAxis allowDecimals={false} tick={{ fontSize: 10, fill: '#64798A' }} axisLine={false} tickLine={false} />
              <Tooltip formatter={(value) => [`${value} gene${Number(value) === 1 ? '' : 's'}`, 'Library entries']} cursor={{ fill: '#F1F6F8' }} />
              <Bar dataKey="count" radius={[5, 5, 0, 0]} maxBarSize={42} onClick={(data) => onFamilySelect(data.family)} className="cursor-pointer">
                {familyDistribution.map((entry, index) => <Cell key={entry.family} fill={entry.count > 1 ? '#138A83' : '#6686A5'} opacity={0.78 + index * 0.025} />)}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="card min-w-0 p-5 sm:p-6 xl:col-span-2">
        <div className="mb-3 flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
          <div><h2 className="text-base font-semibold text-[#16324F]">One Health sector comparison</h2><p className="mt-1 text-xs leading-5 text-slate-500">Illustrative surveillance emphasis index · not measured prevalence</p></div>
          <Badge tone="amber">Simulated index</Badge>
        </div>
        <div className="grid items-center gap-4 md:grid-cols-[minmax(0,1fr)_280px]">
          <div className="h-[300px] min-w-0" role="img" aria-label="Radar chart comparing illustrative surveillance emphasis across human, animal, and environmental sectors">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData} outerRadius="72%">
                <PolarGrid stroke="#DCE5EA" />
                <PolarAngleAxis dataKey="dimension" tick={{ fontSize: 10, fill: '#64798A' }} />
                <Tooltip formatter={(value, name) => [`${value} / 100`, name]} />
                <Legend wrapperStyle={{ fontSize: 11 }} iconType="circle" />
                {healthSectors.map((sector, index) => <Radar key={sector.id} name={sector.shortTitle} dataKey={sector.shortTitle} stroke={radarColors[index]} fill={radarColors[index]} fillOpacity={0.1} strokeWidth={2} />)}
              </RadarChart>
            </ResponsiveContainer>
          </div>
          <div className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-4">
            <div className="eyebrow mb-2">How to read this chart</div>
            <p className="text-xs leading-5 text-slate-600">The 0–100 values are invented teaching values used only to compare surveillance themes. They are not AMR rates, prevalence estimates, or findings from a real location.</p>
            <div className="mt-4 flex items-center gap-2 border-t border-slate-200 pt-4 text-xs font-medium text-[#138A83]"><span className="h-1.5 w-1.5 rounded-full bg-[#138A83]" /> Select a sector in the Observatory</div>
          </div>
        </div>
      </section>
    </div>
  )
}
