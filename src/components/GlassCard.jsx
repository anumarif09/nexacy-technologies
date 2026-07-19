import React from 'react'
import { motion } from 'framer-motion'

export default function GlassCard({ children, className = '', hover = true, delay = 0, ...rest }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, delay, ease: 'easeOut' }}
      whileHover={hover ? { y: -6, boxShadow: '0 24px 60px rgba(11,15,25,0.10)' } : undefined}
      className={`glass-card rounded-2xl shadow-glass transition-shadow duration-300 ${className}`}
      {...rest}
    >
      {children}
    </motion.div>
  )
}
