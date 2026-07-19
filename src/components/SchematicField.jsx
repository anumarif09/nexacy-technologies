import React from 'react'
import { motion } from 'framer-motion'

// A set of node coordinates (percent-based) and the edges connecting them.
// This is the site's signature visual motif: a quiet network schematic
// that echoes "Nexacy" — nodes, connections, precision — rather than a
// generic blob gradient.
const NODES = [
  { id: 'a', x: 12, y: 22 },
  { id: 'b', x: 30, y: 12 },
  { id: 'c', x: 50, y: 26 },
  { id: 'd', x: 70, y: 14 },
  { id: 'e', x: 88, y: 24 },
  { id: 'f', x: 20, y: 55 },
  { id: 'g', x: 45, y: 50 },
  { id: 'h', x: 65, y: 58 },
  { id: 'i', x: 84, y: 52 },
  { id: 'j', x: 8, y: 82 },
  { id: 'k', x: 36, y: 86 },
  { id: 'l', x: 60, y: 80 },
  { id: 'm', x: 92, y: 84 },
]

const EDGES = [
  ['a', 'b'],
  ['b', 'c'],
  ['c', 'd'],
  ['d', 'e'],
  ['a', 'f'],
  ['c', 'g'],
  ['e', 'i'],
  ['f', 'g'],
  ['g', 'h'],
  ['h', 'i'],
  ['f', 'j'],
  ['g', 'k'],
  ['h', 'l'],
  ['i', 'm'],
  ['j', 'k'],
  ['k', 'l'],
  ['l', 'm'],
]

function findNode(id) {
  return NODES.find((n) => n.id === id)
}

export default function SchematicField({ className = '' }) {
  return (
    <svg
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      className={`absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
    >
      {EDGES.map(([from, to], idx) => {
        const a = findNode(from)
        const b = findNode(to)
        return (
          <motion.line
            key={`${from}-${to}`}
            x1={a.x}
            y1={a.y}
            x2={b.x}
            y2={b.y}
            stroke="#3B82F6"
            strokeWidth="0.15"
            strokeOpacity="0.35"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.35 }}
            transition={{ duration: 1.6, delay: idx * 0.05, ease: 'easeOut' }}
          />
        )
      })}
      {NODES.map((node, idx) => (
        <motion.circle
          key={node.id}
          cx={node.x}
          cy={node.y}
          r={idx % 3 === 0 ? 0.9 : 0.55}
          fill={idx % 4 === 0 ? '#1D4ED8' : '#3B82F6'}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.4 + idx * 0.06 }}
        />
      ))}
    </svg>
  )
}
