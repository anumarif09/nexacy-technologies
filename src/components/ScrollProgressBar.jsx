import React from 'react'
import { motion } from 'framer-motion'
import useScrollProgress from '../hooks/useScrollProgress'

export default function ScrollProgressBar() {
  const { progress } = useScrollProgress()

  return (
    <div className="fixed top-0 inset-x-0 z-[70] h-[3px] bg-transparent" aria-hidden="true">
      <motion.div
        className="h-full bg-gradient-to-r from-accent-deep via-accent to-accent-light"
        style={{ width: `${progress * 100}%` }}
        transition={{ ease: 'linear' }}
      />
    </div>
  )
}
