
import React from "react";
import { motion } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";
import Button from "../components/Button";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen overflow-hidden bg-[#0B0B0F]"
    >
      {/* Background Glow */}
      <div className="absolute -top-52 left-1/2 -translate-x-1/2 h-[700px] w-[700px] rounded-full bg-blue-600/20 blur-[180px]" />

      {/* Grid */}
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 lg:px-12">

        <div className="grid w-full grid-cols-1 items-center gap-16 lg:grid-cols-2">

          {/* LEFT */}

          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: .8 }}
          >

            <motion.div
              initial={{ opacity:0,y:20 }}
              animate={{ opacity:1,y:0 }}
              transition={{ delay:.2 }}
              className="mb-8 inline-flex items-center rounded-full border border-cyan-500/30 bg-cyan-500/10 px-5 py-2 text-xs uppercase tracking-[.35em] text-cyan-300"
            >
              ENGINEERING TOMORROW
            </motion.div>

            <motion.h1
              initial={{ opacity:0,y:30 }}
              animate={{ opacity:1,y:0 }}
              transition={{ delay:.3 }}
              className="font-black leading-none tracking-tight"
            >

              <span className="block text-6xl md:text-7xl lg:text-8xl text-white">
                We
              </span>

              <span className="block text-6xl md:text-7xl lg:text-8xl bg-gradient-to-r from-blue-500 via-cyan-400 to-cyan-300 bg-clip-text text-transparent">
                Engineer
              </span>

              <span className="block text-6xl md:text-7xl lg:text-8xl text-white">
                Tomorrow.
              </span>

            </motion.h1>

            <motion.p
              initial={{ opacity:0,y:30 }}
              animate={{ opacity:1,y:0 }}
              transition={{ delay:.45 }}
              className="mt-8 max-w-xl text-lg leading-8 text-gray-400"
            >
              Nexacy Technologies creates intelligent software,
              AI-powered platforms and enterprise systems that help
              ambitious businesses innovate, scale and lead with
              confidence.
            </motion.p>

            <motion.div
              initial={{ opacity:0,y:20 }}
              animate={{ opacity:1,y:0 }}
              transition={{ delay:.6 }}
              className="mt-10 flex flex-wrap gap-5"
            >

              <Button
                as="a"
                href="#contact"
                variant="primary"
                icon={FiArrowRight}
              >
                Start a Project
              </Button>

              <a
                href="#services"
                className="rounded-full border border-white/10 px-8 py-4 text-sm font-medium text-white transition-all duration-300 hover:border-cyan-400 hover:bg-cyan-400/10"
              >
                Explore Services
              </a>

            </motion.div>

            <motion.div
              initial={{ opacity:0 }}
              animate={{ opacity:1 }}
              transition={{ delay:.8 }}
              className="mt-16 flex flex-wrap gap-10"
            >

              <div>
                <p className="text-4xl font-bold text-white">AI</p>
                <span className="text-sm text-gray-500">
                  Intelligent Solutions
                </span>
              </div>

              <div>
                <p className="text-4xl font-bold text-white">Cloud</p>
                <span className="text-sm text-gray-500">
                  Modern Infrastructure
                </span>
              </div>

              <div>
                <p className="text-4xl font-bold text-white">
                  Security
                </p>
                <span className="text-sm text-gray-500">
                  Enterprise Ready
                </span>
              </div>

            </motion.div>

          </motion.div>

          {/* RIGHT SIDE WILL CONTINUE */}
                    {/* RIGHT */}

          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="relative flex items-center justify-center h-[650px]"
          >
            {/* Outer Glow */}
            <div className="absolute h-[520px] w-[520px] rounded-full bg-blue-600/10 blur-[120px]" />

            {/* Main Circle */}
            <motion.div
              animate={{ rotate: 360 }}
              transition={{
                repeat: Infinity,
                duration: 30,
                ease: "linear",
              }}
              className="absolute h-[420px] w-[420px] rounded-full border border-cyan-500/20"
            />

            <motion.div
              animate={{ rotate: -360 }}
              transition={{
                repeat: Infinity,
                duration: 20,
                ease: "linear",
              }}
              className="absolute h-[300px] w-[300px] rounded-full border border-blue-500/20"
            />

            {/* SVG Connections */}

            <svg
              className="absolute h-[420px] w-[420px]"
              viewBox="0 0 420 420"
            >
              <line
                x1="210"
                y1="210"
                x2="210"
                y2="60"
                stroke="#06B6D4"
                strokeWidth="2"
              />

              <line
                x1="210"
                y1="210"
                x2="360"
                y2="210"
                stroke="#06B6D4"
                strokeWidth="2"
              />

              <line
                x1="210"
                y1="210"
                x2="210"
                y2="360"
                stroke="#06B6D4"
                strokeWidth="2"
              />

              <line
                x1="210"
                y1="210"
                x2="60"
                y2="210"
                stroke="#06B6D4"
                strokeWidth="2"
              />
            </svg>

            {/* Center Logo */}

            <motion.div
              animate={{
                scale: [1, 1.05, 1],
              }}
              transition={{
                repeat: Infinity,
                duration: 3,
              }}
              className="absolute flex h-28 w-28 items-center justify-center rounded-full border border-cyan-400/40 bg-[#14141A] shadow-[0_0_60px_rgba(6,182,212,.35)]"
            >
              <span className="text-4xl font-black text-white">
                N
              </span>
            </motion.div>

            {/* Top */}

            <motion.div
              animate={{ y: [-8, 8, -8] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute top-10 flex h-16 w-16 items-center justify-center rounded-full border border-cyan-400/40 bg-[#111]"
            >
              AI
            </motion.div>

            {/* Right */}

            <motion.div
              animate={{ x: [-8, 8, -8] }}
              transition={{ repeat: Infinity, duration: 5 }}
              className="absolute right-0 flex h-16 w-16 items-center justify-center rounded-full border border-blue-400/40 bg-[#111]"
            >
              Web
            </motion.div>

            {/* Bottom */}

            <motion.div
              animate={{ y: [8, -8, 8] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="absolute bottom-10 flex h-16 w-16 items-center justify-center rounded-full border border-cyan-400/40 bg-[#111]"
            >
              Cloud
            </motion.div>

            {/* Left */}

            <motion.div
              animate={{ x: [8, -8, 8] }}
              transition={{ repeat: Infinity, duration: 5 }}
              className="absolute left-0 flex h-16 w-16 items-center justify-center rounded-full border border-blue-400/40 bg-[#111]"
            >
              Apps
            </motion.div>

            {/* Floating Dots */}

            {[...Array(20)].map((_, i) => (
              <motion.div
                key={i}
                animate={{
                  y: [-20, 20, -20],
                  opacity: [0.3, 1, 0.3],
                }}
                transition={{
                  duration: 3 + Math.random() * 3,
                  repeat: Infinity,
                }}
                className="absolute h-2 w-2 rounded-full bg-cyan-400"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
              />
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}

      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{
          repeat: Infinity,
          duration: 2,
        }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-3">
          <span className="text-xs tracking-[0.4em] text-gray-500 uppercase">
            Scroll
          </span>

          <div className="h-10 w-6 rounded-full border border-white/20 flex justify-center">
            <motion.div
              animate={{ y: [2, 18, 2] }}
              transition={{
                repeat: Infinity,
                duration: 2,
              }}
              className="mt-2 h-2 w-2 rounded-full bg-cyan-400"
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}