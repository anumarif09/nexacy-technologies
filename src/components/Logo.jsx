import React from 'react'

export default function Logo({ light = false }) {
  return (
    <a href="#home" className="flex items-center gap-2.5 shrink-0" aria-label="Nexacy Technologies home">
      <svg width="30" height="30" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill={light ? '#FFFFFF' : '#0B0F19'} />
        <circle cx="20" cy="44" r="4" fill="#3B82F6" />
        <circle cx="44" cy="20" r="4" fill="#3B82F6" />
        <circle cx="44" cy="44" r="4" fill="#93C5FD" />
        <path
          d="M20 44L44 20M44 20L44 44"
          stroke="#3B82F6"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={`font-display font-semibold text-lg tracking-tight ${
          light ? 'text-white' : 'text-ink'
        }`}
      >
        Nexacy
      </span>
    </a>
  )
}
