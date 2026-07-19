import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Loader({ isLoading }) {
  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-base"
        >
          <motion.svg
            width="52"
            height="52"
            viewBox="0 0 64 64"
            fill="none"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <rect width="64" height="64" rx="14" fill="#0B0F19" />
            <motion.circle
              cx="20"
              cy="44"
              r="4"
              fill="#3B82F6"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.4, repeat: Infinity, delay: 0 }}
            />
            <motion.circle
              cx="44"
              cy="20"
              r="4"
              fill="#3B82F6"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.4, repeat: Infinity, delay: 0.3 }}
            />
            <motion.circle
              cx="44"
              cy="44"
              r="4"
              fill="#93C5FD"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1.4, repeat: Infinity, delay: 0.6 }}
            />
            <path d="M20 44L44 20M44 20L44 44" stroke="#3B82F6" strokeWidth="2" strokeLinecap="round" />
          </motion.svg>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-5 font-mono text-xs tracking-[0.3em] uppercase text-ink-faint"
          >
            Nexacy Technologies
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
