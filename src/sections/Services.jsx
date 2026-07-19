import React from "react";
import { motion } from "framer-motion";
import {
  FiCode,
  FiGlobe,
  FiSmartphone,
  FiCpu,
  FiCloud,
  FiPenTool,
  FiDatabase,
  FiSettings,
  FiShield,
  FiBriefcase,
  FiArrowRight,
} from "react-icons/fi";

const services = [
  {
    number: "01",
    title: "Custom Software Development",
    icon: <FiCode size={28} />,
    desc: "Scalable enterprise software engineered specifically around your business goals.",
  },
  {
    number: "02",
    title: "Web Development",
    icon: <FiGlobe size={28} />,
    desc: "Fast, secure and modern websites & web applications built with the latest technologies.",
  },
  {
    number: "03",
    title: "Mobile App Development",
    icon: <FiSmartphone size={28} />,
    desc: "Beautiful Android & iOS applications designed for performance and user experience.",
  },
  {
    number: "04",
    title: "AI & Machine Learning",
    icon: <FiCpu size={28} />,
    desc: "Intelligent automation, AI integrations and data-driven software solutions.",
  },
  {
    number: "05",
    title: "Cloud Solutions",
    icon: <FiCloud size={28} />,
    desc: "Cloud infrastructure, deployment and scalable hosting for modern businesses.",
  },
  {
    number: "06",
    title: "UI / UX Design",
    icon: <FiPenTool size={28} />,
    desc: "Premium interfaces that combine aesthetics with exceptional user experience.",
  },
  {
    number: "07",
    title: "ERP & CRM Systems",
    icon: <FiDatabase size={28} />,
    desc: "Business management platforms that simplify operations and improve productivity.",
  },
  {
    number: "08",
    title: "DevOps & Automation",
    icon: <FiSettings size={28} />,
    desc: "CI/CD pipelines, deployment automation and infrastructure optimization.",
  },
  {
    number: "09",
    title: "Cybersecurity",
    icon: <FiShield size={28} />,
    desc: "Protect your business with secure architecture and modern security practices.",
  },
  {
    number: "10",
    title: "IT Consulting",
    icon: <FiBriefcase size={28} />,
    desc: "Technology consulting that helps businesses make better engineering decisions.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#0B0B0F] py-32 px-6"
    >
      {/* Background Glow */}
      <div className="absolute left-1/2 top-0 h-[700px] w-[700px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[180px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: .7 }}
          className="text-center"
        >
          <span className="uppercase tracking-[.4em] text-cyan-400 text-sm">
            Our Expertise
          </span>

          <h2 className="mt-6 text-5xl lg:text-7xl font-black text-white">
            Engineering
            <span className="block bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent">
              Digital Excellence
            </span>
          </h2>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-gray-400">
            Every solution we build is engineered with scalability, performance
            and long-term business impact in mind.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="mt-24 grid gap-8 md:grid-cols-2">

          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: .6,
                delay: index * 0.08,
              }}
              whileHover={{ y: -8 }}
              className="group rounded-[30px] border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-all duration-500 hover:border-cyan-400/50 hover:bg-white/10"
            >
              <div className="flex items-start justify-between">

                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#06B6D4] text-white shadow-[0_0_35px_rgba(37,99,235,.35)]">
                  {service.icon}
                </div>

                <span className="text-5xl font-black text-white/10 transition duration-500 group-hover:text-cyan-400/20">
                  {service.number}
                </span>

              </div>

              <h3 className="mt-8 text-2xl font-bold text-white">
                {service.title}
              </h3>

              <p className="mt-5 leading-8 text-gray-400">
                {service.desc}
              </p>

              <div className="mt-8 flex items-center gap-2 text-cyan-400 font-medium group-hover:translate-x-2 transition duration-300">
                Learn More
                <FiArrowRight />
              </div>
            </motion.div>
          ))}

        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: .3 }}
          className="mt-28 rounded-[40px] border border-cyan-500/20 bg-gradient-to-r from-[#111827] to-[#0F172A] p-12 text-center"
        >
          <h3 className="text-4xl font-bold text-white">
            Have an idea worth building?
          </h3>

          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-400">
            From concept to deployment, Nexacy transforms ambitious ideas into
            powerful digital products.
          </p>

          <a
            href="#contact"
            className="mt-10 inline-flex items-center rounded-full bg-gradient-to-r from-[#2563EB] to-[#06B6D4] px-8 py-4 font-semibold text-white shadow-[0_0_35px_rgba(37,99,235,.35)] transition hover:scale-105"
          >
            Start Your Project
          </a>
        </motion.div>

      </div>
    </section>
  );
}