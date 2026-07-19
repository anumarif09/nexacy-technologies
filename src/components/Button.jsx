import React from 'react'
import { motion } from 'framer-motion'

const VARIANTS = {
  primary:
    'bg-ink text-white hover:bg-accent-dim shadow-glass-lg border border-ink',
  secondary:
    'bg-white/70 text-ink border border-line hover:border-accent hover:text-accent-dim glass',
  ghost: 'bg-transparent text-ink hover:text-accent-dim',
}

export default function Button({
  children,
  variant = 'primary',
  as = 'button',
  href,
  className = '',
  icon: Icon,
  onClick,
  type = 'button',
  ...rest
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-300 ${VARIANTS[variant]} ${className}`

  const content = (
    <>
      <span>{children}</span>
      {Icon && <Icon className="text-base" aria-hidden="true" />}
    </>
  )

  const MotionTag = as === 'a' ? motion.a : motion.button

  return (
    <MotionTag
      href={as === 'a' ? href : undefined}
      type={as === 'button' ? type : undefined}
      onClick={onClick}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      className={classes}
      {...rest}
    >
      {content}
    </MotionTag>
  )
}
