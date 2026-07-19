import React from 'react'
import { motion } from 'framer-motion'
import { FiCode, FiCloud, FiCpu, FiLayers, FiGitBranch } from 'react-icons/fi'

const ITEMS = [
  { Icon: FiCode, top: '14%', left: '8%', delay: 0, size: 22 },
  { Icon: FiCloud, top: '62%', left: '4%', delay: 0.6, size: 26 },
  { Icon: FiCpu, top: '20%', left: '90%', delay: 0.3, size: 24 },
  { Icon: FiLayers, top: '72%', left: '88%', delay: 0.9, size: 22 },
  { Icon: FiGitBranch, top: '46%', left: '95%', delay: 1.2, size: 18 },
]

export default function FloatingElements() {
  return (
    <div className="pointer-events-none absolute inset-0 hidden sm:block" aria-hidden="true">
      {ITEMS.map(({ Icon, top, left, delay, size }, idx) => (
        <motion.div
          key={idx}
          className="absolute flex items-center justify-center rounded-2xl glass shadow-glass"
          style={{ top, left, width: size + 24, height: size + 24 }}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay }}
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5 + idx, repeat: Infinity, ease: 'easeInOut', delay }}
          >
            <Icon size={size} className="text-accent-dim" />
          </motion.div>
        </motion.div>
      ))}
    </div>
  )
}
