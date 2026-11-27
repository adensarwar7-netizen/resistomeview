const nodes = [
  { x: 96, y: 105, r: 27, label: 'GENE', color: '#4FC3BA' },
  { x: 242, y: 67, r: 17, label: '', color: '#7EA8C5' },
  { x: 382, y: 105, r: 29, label: 'CELL', color: '#4FC3BA' },
  { x: 512, y: 171, r: 21, label: '', color: '#D5B06A' },
  { x: 442, y: 320, r: 30, label: 'DRUG', color: '#7EA8C5' },
  { x: 289, y: 399, r: 24, label: 'HOST', color: '#D5B06A' },
  { x: 124, y: 335, r: 30, label: 'ENV.', color: '#4FC3BA' },
  { x: 58, y: 224, r: 14, label: '', color: '#7EA8C5' },
  { x: 353, y: 231, r: 14, label: '', color: '#D5B06A' },
  { x: 201, y: 238, r: 12, label: '', color: '#4FC3BA' },
]

const connections = [
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 6], [6, 7], [7, 0],
  [0, 9], [9, 2], [2, 8], [8, 4], [4, 5], [5, 6], [6, 9], [9, 1],
]

export function MolecularNetwork({ className = '' }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 580 470" fill="none" role="img" aria-label="Illustrative molecular network connecting genes, cells, drugs, hosts, and the environment">
      <defs>
        <radialGradient id="network-glow"><stop stopColor="#138A83" stopOpacity=".14" /><stop offset="1" stopColor="#138A83" stopOpacity="0" /></radialGradient>
        <filter id="node-shadow"><feDropShadow dx="0" dy="4" stdDeviation="8" floodColor="#061B2C" floodOpacity=".2" /></filter>
      </defs>
      <circle cx="295" cy="235" r="220" fill="url(#network-glow)" />
      <circle cx="295" cy="235" r="185" stroke="white" strokeOpacity=".07" strokeDasharray="2 9" />
      <circle cx="295" cy="235" r="112" stroke="white" strokeOpacity=".08" />
      <g stroke="#8BB5C8" strokeOpacity=".22">
        {connections.map(([from, to], index) => (
          <line key={index} x1={nodes[from].x} y1={nodes[from].y} x2={nodes[to].x} y2={nodes[to].y} className={index % 3 === 0 ? 'flow-line' : ''} />
        ))}
      </g>
      <g filter="url(#node-shadow)">
        {nodes.map((node, index) => (
          <g key={index}>
            <circle cx={node.x} cy={node.y} r={node.r + 7} fill={node.color} fillOpacity=".07" className="pulse-ring" style={{ animationDelay: `${index * 0.3}s` }} />
            <circle cx={node.x} cy={node.y} r={node.r} fill="#173A57" stroke={node.color} strokeOpacity=".65" />
            {node.label ? (
              <text x={node.x} y={node.y + 3.5} fill="#D8E7EE" fontSize={node.r > 25 ? 9 : 7} fontWeight="700" letterSpacing="1" textAnchor="middle">{node.label}</text>
            ) : (
              <>
                <circle cx={node.x} cy={node.y} r="3.5" fill={node.color} />
                <circle cx={node.x - 7} cy={node.y + 5} r="2" fill={node.color} fillOpacity=".6" />
                <circle cx={node.x + 6} cy={node.y - 5} r="2" fill={node.color} fillOpacity=".6" />
              </>
            )}
          </g>
        ))}
      </g>
      <g>
        <path d="M295 173 351 204 351 266 295 297 239 266 239 204Z" fill="#138A83" fillOpacity=".13" stroke="#4FC3BA" strokeOpacity=".6" />
        <text x="295" y="231" textAnchor="middle" fill="white" fontSize="27" fontWeight="700" letterSpacing="1">AMR</text>
        <text x="295" y="253" textAnchor="middle" fill="#A8C9D3" fontSize="8" fontWeight="600" letterSpacing="2">CONNECTED SYSTEM</text>
      </g>
      <text x="46" y="438" fill="#8AA5B7" fontSize="9" letterSpacing="1.4">GENE → MECHANISM → PHENOTYPE</text>
      <text x="533" y="438" textAnchor="end" fill="#8AA5B7" fontSize="9" letterSpacing="1.4">ONE HEALTH</text>
    </svg>
  )
}
