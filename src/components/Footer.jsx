import React from 'react'
import { FiLinkedin, FiTwitter, FiGithub, FiInstagram, FiMail, FiPhone, FiMapPin } from 'react-icons/fi'
import { NAV_LINKS, SERVICES } from '../utils/data'
import Logo from './Logo'

const SOCIALS = [
  { Icon: FiLinkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  { Icon: FiTwitter, href: 'https://twitter.com', label: 'Twitter' },
  { Icon: FiGithub, href: 'https://github.com', label: 'GitHub' },
  { Icon: FiInstagram, href: 'https://instagram.com', label: 'Instagram' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative bg-ink text-white/80">
      <div className="container-nexacy px-6 sm:px-10 lg:px-16 pt-20 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
          <div className="flex flex-col gap-4 max-w-xs">
            <Logo light />
            <p className="text-sm leading-relaxed text-white/60">
              Building the future with intelligent software — custom platforms, AI, and cloud
              engineering for ambitious businesses.
            </p>
            <div className="flex items-center gap-3 mt-2">
              {SOCIALS.map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 hover:border-accent hover:text-accent-light transition-colors"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold tracking-wide text-white uppercase mb-5">
              Quick Links
            </h4>
            <ul className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-white/60 hover:text-accent-light transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold tracking-wide text-white uppercase mb-5">
              Services
            </h4>
            <ul className="flex flex-col gap-3">
              {SERVICES.slice(0, 6).map((service) => (
                <li key={service.title}>
                  <a href="#services" className="text-sm text-white/60 hover:text-accent-light transition-colors">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm font-semibold tracking-wide text-white uppercase mb-5">
              Contact
            </h4>
            <ul className="flex flex-col gap-4 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <FiMapPin className="mt-0.5 shrink-0 text-accent-light" />
                <span>Karachi, Pakistan &nbsp;·&nbsp; Remote-first, global clients</span>
              </li>
              <li className="flex items-center gap-3">
                <FiMail className="shrink-0 text-accent-light" />
                <a href="mailto:hello@nexacytech.com" className="hover:text-accent-light transition-colors">
                  hello@nexacytech.com
                </a>
              </li>
              <li className="flex items-center gap-3">
                <FiPhone className="shrink-0 text-accent-light" />
                <a href="tel:+11234567890" className="hover:text-accent-light transition-colors">
                  +1 (123) 456-7890
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
          <p>© {year} Nexacy Technologies. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white/70 transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white/70 transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
