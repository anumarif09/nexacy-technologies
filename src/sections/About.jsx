import React from 'react'
import { motion } from 'framer-motion'
import { FiTarget, FiEye } from 'react-icons/fi'
import SectionHeading from '../components/SectionHeading'
import GlassCard from '../components/GlassCard'
import { CORE_VALUES } from '../utils/data'

export default function About() {
  return (
    <section id="about" className="section-pad bg-base">
      <div className="container-nexacy flex flex-col gap-16">
        <SectionHeading
          eyebrow="About Nexacy"
          title="Engineering discipline. Design sensibility. Real business outcomes."
          description="Founded by engineers who were tired of watching good ideas get buried under bad software, Nexacy Technologies has spent nearly a decade turning ambitious ideas into products that scale."
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-5 justify-center"
          >
            <h3 className="font-display text-2xl font-semibold text-ink">Our Story</h3>
            <p className="text-ink-muted leading-relaxed">
              Nexacy Technologies started in a small room with three engineers and one conviction:
              software should be built with the same precision as the machines it runs on. What
              began as a boutique development studio has grown into a full-service technology
              partner trusted by fintech, healthcare, logistics, and retail companies across the
              globe.
            </p>
            <p className="text-ink-muted leading-relaxed">
              We don&apos;t chase trends. We study problems, design systems that fit the way our
              clients actually work, and ship code we would be proud to maintain ourselves five
              years from now.
            </p>

            <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 rounded-xl border border-line p-4">
                <FiTarget className="mt-1 text-accent-dim shrink-0" size={20} />
                <div>
                  <p className="font-semibold text-ink text-sm mb-1">Our Mission</p>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    Equip businesses with intelligent, reliable software that removes friction and
                    unlocks growth.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 rounded-xl border border-line p-4">
                <FiEye className="mt-1 text-accent-dim shrink-0" size={20} />
                <div>
                  <p className="font-semibold text-ink text-sm mb-1">Our Vision</p>
                  <p className="text-sm text-ink-muted leading-relaxed">
                    To be the engineering partner ambitious companies call first when the problem
                    actually matters.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="relative rounded-3xl overflow-hidden min-h-[320px] glass-card shadow-glass-lg"
          >
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=1200&auto=format&fit=crop"
              alt="Nexacy Technologies engineering team collaborating in a modern office"
              className="h-full w-full object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white">
              <p className="font-mono text-xs tracking-widest uppercase text-white/70">
                Why clients choose us
              </p>
              <p className="mt-2 font-display text-lg font-semibold leading-snug">
                Senior engineers, transparent process, software built to last.
              </p>
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {CORE_VALUES.map((value, idx) => (
            <GlassCard key={value.title} delay={idx * 0.08} className="p-6">
              <span className="font-mono text-xs text-accent-dim">{`0${idx + 1}`}</span>
              <h4 className="mt-3 font-display font-semibold text-lg text-ink">{value.title}</h4>
              <p className="mt-2 text-sm text-ink-muted leading-relaxed">{value.description}</p>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  )
}
