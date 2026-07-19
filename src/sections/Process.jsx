import React from "react";
import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Discovery",
    description:
      "Understanding your business goals, users and technical requirements.",
  },
  {
    number: "02",
    title: "Strategy",
    description:
      "Planning architecture, technologies and the product roadmap.",
  },
  {
    number: "03",
    title: "Design",
    description:
      "Creating premium UI/UX focused on usability and performance.",
  },
  {
    number: "04",
    title: "Development",
    description:
      "Engineering scalable software using modern technologies.",
  },
  {
    number: "05",
    title: "Testing",
    description:
      "Quality assurance, optimization and security validation.",
  },
  {
    number: "06",
    title: "Deployment",
    description:
      "Launching reliable solutions with monitoring and automation.",
  },
  {
    number: "07",
    title: "Support",
    description:
      "Continuous improvements, maintenance and future growth.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="relative overflow-hidden bg-[#0B0B0F] py-32"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,.12),transparent_65%)]" />

      <div className="relative mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="text-center"
        >

          <span className="text-cyan-400 tracking-[.35em] uppercase text-sm">
            Our Process
          </span>

          <h2 className="mt-6 text-5xl md:text-7xl font-black text-white">
            From Vision
            <span className="block bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
              To Reality
            </span>
          </h2>

          <p className="mt-8 mx-auto max-w-3xl text-lg text-gray-400 leading-8">
            Every successful product follows a structured engineering process.
            At Nexacy we build with clarity, precision and long-term scalability.
          </p>

        </motion.div>

        <div className="mt-24 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => (
  <motion.div
    key={step.number}
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{
      delay: index * 0.12,
      duration: 0.6,
    }}
    whileHover={{
      y: -10,
    }}
    className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl"
  >
    {/* Hover Glow */}
    <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100 bg-gradient-to-br from-blue-600/20 via-cyan-500/10 to-transparent" />

    {/* Number */}
    <span className="relative text-cyan-400 text-sm tracking-[.4em]">
      {step.number}
    </span>

    {/* Title */}
    <h3 className="relative mt-6 text-3xl font-bold text-white">
      {step.title}
    </h3>

    {/* Description */}
    <p className="relative mt-5 leading-8 text-gray-400">
      {step.description}
    </p>

    {/* Bottom Line */}
    <div className="relative mt-10 h-1 w-full overflow-hidden rounded-full bg-white/10">
      <motion.div
        whileHover={{ width: "100%" }}
        className="h-full w-0 bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-500"
      />
    </div>

    {/* Step Indicator */}
    <div className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-500/10 text-cyan-400 font-bold">
      →
    </div>
  </motion.div>
))}</div>

<motion.div
  initial={{ opacity: 0, y: 40 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true }}
  transition={{ delay: 0.3 }}
  className="mt-24 rounded-[40px] border border-white/10 bg-gradient-to-r from-[#2563EB]/10 via-[#06B6D4]/10 to-transparent p-12 text-center"
>
  <h2 className="text-4xl md:text-5xl font-black text-white">
    Every Great Product Starts
    <span className="block text-cyan-400">
      With the Right Process
    </span>
  </h2>

  <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-400">
    Our engineering methodology ensures every project is scalable,
    secure, maintainable and built for long-term success.
  </p>

  <a
    href="#contact"
    className="mt-10 inline-flex rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-10 py-5 font-semibold text-white shadow-[0_0_35px_rgba(37,99,235,.35)] transition duration-300 hover:scale-105"
  >
    Let's Build Together
  </a>
</motion.div>

</div>
</section>
);
}