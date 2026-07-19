import React from "react";
import { motion } from "framer-motion";

export default function CEO() {
  return (
    <section
      id="founder"
      className="relative overflow-hidden bg-[#0B0B0F] py-32 px-6"
    >
      {/* Background */}

      <div className="absolute left-1/2 top-0 h-[650px] w-[650px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[180px]" />

      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-20 lg:grid-cols-2">

        {/* LEFT */}

        <motion.div
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
          className="relative flex justify-center"
        >

          {/* Glow */}

          <div className="absolute h-[420px] w-[420px] rounded-full bg-cyan-500/10 blur-[120px]" />

          {/* Image */}

          <div className="relative overflow-hidden rounded-[40px] border border-white/10 bg-[#111] p-3">

            <img
              src="/founder.jpg"
              alt="Founder"
              className="h-[620px] w-[460px] object-cover rounded-[30px]"
            />

            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />

          </div>

        </motion.div>

        {/* RIGHT */}

        <motion.div
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: .8 }}
          viewport={{ once: true }}
        >

          <span className="uppercase tracking-[.4em] text-cyan-400 text-sm">
            Founder & CEO
          </span>

          <h2 className="mt-5 text-5xl lg:text-7xl font-black text-white leading-tight">
            Muhammad
            <span className="block bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
              Arham Shaikh
            </span>
          </h2>

          <p className="mt-8 text-lg leading-8 text-gray-400">
            Software Engineer, entrepreneur and founder of Nexacy Technologies.
            My vision is simple — engineer technology that solves real-world
            problems and helps businesses grow through innovation.
          </p>

          {/* Quote */}

          <div className="mt-10 rounded-3xl border border-cyan-500/20 bg-cyan-500/5 p-8">

            <p className="text-2xl font-semibold leading-relaxed text-white italic">
              "Technology isn't about writing code.
              <br />
              It's about engineering the future."
            </p>

          </div>

          {/* Timeline */}

          <div className="mt-14 space-y-8">
            </div>
                 {[
            {
              year: "2024",
              title: "Started the Journey",
              desc: "Began building software products while pursuing Software Engineering.",
            },
            {
              year: "2025",
              title: "Real Projects",
              desc: "Worked on enterprise systems, automation, web platforms and AI-based solutions.",
            },
            {
              year: "2026",
              title: "Founded Nexacy",
              desc: "Established Nexacy Technologies with a vision to engineer intelligent digital solutions.",
            },
            {
              year: "Future",
              title: "Global Innovation",
              desc: "Building world-class software, AI platforms and enterprise products for businesses worldwide.",
            },
          ].map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: index * 0.15,
                duration: 0.6,
              }}
              className="relative pl-10"
            >
              {/* Vertical Line */}

              <div className="absolute left-3 top-0 h-full w-px bg-white/10" />

              {/* Dot */}

              <div className="absolute left-0 top-2 h-6 w-6 rounded-full border border-cyan-400 bg-[#0B0B0F] flex items-center justify-center">
                <div className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
              </div>

              <span className="text-cyan-400 text-sm tracking-[.25em] uppercase">
                {item.year}
              </span>

              <h3 className="mt-2 text-2xl font-bold text-white">
                {item.title}
              </h3>

              <p className="mt-3 leading-8 text-gray-400">
                {item.desc}
              </p>
            </motion.div>
          ))}

          {/* Vision Card */}

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: .4 }}
            className="mt-16 rounded-[32px] border border-white/10 bg-white/5 backdrop-blur-xl p-8"
          >

            <span className="text-cyan-400 uppercase tracking-[.35em] text-xs">
              Vision
            </span>

            <h3 className="mt-5 text-3xl font-bold text-white">
              Engineering Technology That Creates Impact
            </h3>

            <p className="mt-5 text-gray-400 leading-8">
              At Nexacy, we believe technology should solve meaningful
              problems. Every product we build is engineered with precision,
              innovation and long-term scalability.
            </p>

          </motion.div>

          {/* CTA */}

         <motion.a
  href="#contact"
  whileHover={{ scale: 1.05 }}
  whileTap={{ scale: 0.98 }}
  className="mt-12 inline-flex items-center rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-8 py-4 font-semibold text-white shadow-[0_0_35px_rgba(37,99,235,.35)] transition-all duration-300 hover:scale-105"
>
  Connect With the Founder
</motion.a>

        </motion.div>

      </div>
    </section>
  );
}

