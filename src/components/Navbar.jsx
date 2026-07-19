import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMenu, FiX } from 'react-icons/fi'
import { NAV_LINKS } from '../utils/data'
import useScrollProgress from '../hooks/useScrollProgress'
import Button from './Button'
import Logo from './Logo'
import MobileMenu from './MobileMenu'

export default function Navbar() {
  const { scrolled } = useScrollProgress(24)
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <motion.header
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div
          className={`container-nexacy flex items-center justify-between rounded-2xl px-5 sm:px-7 transition-all duration-300 ${
            scrolled ? 'glass shadow-glass py-2.5' : 'py-1.5'
          }`}
        >
          <Logo />

          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-ink-soft hover:text-accent-dim transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <Button as="a" href="#contact" variant="primary" className="!px-6 !py-2.5 text-sm">
              Get Started
            </Button>
          </div>

          <button
            className="lg:hidden text-ink text-2xl p-2 -mr-2"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={menuOpen}
          >
            <FiMenu />
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && <MobileMenu onClose={() => setMenuOpen(false)} />}
      </AnimatePresence>
    </>
  )
}
