import React, { useEffect } from 'react'
import { motion } from 'framer-motion'
import { FiX } from 'react-icons/fi'
import { NAV_LINKS } from '../utils/data'
import Button from './Button'
import Logo from './Logo'

export default function MobileMenu({ onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
    }
  }, [])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[60] bg-base/98 backdrop-blur-xl lg:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.35 }}
        className="flex flex-col h-full px-6 pt-6 pb-10"
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button
            onClick={onClose}
            aria-label="Close navigation menu"
            className="text-2xl text-ink p-2 -mr-2"
          >
            <FiX />
          </button>
        </div>

        <nav className="flex flex-col gap-1 mt-12" aria-label="Mobile primary navigation">
          {NAV_LINKS.map((link, idx) => (
            <motion.a
              key={link.href}
              href={link.href}
              onClick={onClose}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.06 * idx }}
              className="py-4 text-2xl font-display font-medium text-ink border-b border-line/70 hover:text-accent-dim transition-colors"
            >
              {link.label}
            </motion.a>
          ))}
        </nav>

        <div className="mt-auto pt-8">
          <Button as="a" href="#contact" onClick={onClose} variant="primary" className="w-full">
            Get Started
          </Button>
        </div>
      </motion.div>
    </motion.div>
  )
}
