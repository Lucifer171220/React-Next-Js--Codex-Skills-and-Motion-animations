"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { Variants } from "framer-motion";
import type { CSSProperties } from "react";

const matchStats = [
  { label: "Round", value: "04" },
  { label: "Timer", value: "01:48" },
  { label: "Signal", value: "Live" }
];

const laneSignals = [
  { label: "Top lane", value: "76%", speed: "3.8s", delay: "0s" },
  { label: "Mid lane", value: "91%", speed: "4.7s", delay: "-1.2s" },
  { label: "Low lane", value: "64%", speed: "4.2s", delay: "-2s" }
];

const eventFeed = [
  { time: "01:47", title: "Boost window", meta: "Cyan lane" },
  { time: "01:39", title: "Shield break", meta: "Flux corner" },
  { time: "01:28", title: "Combo hold", meta: "Center stack" },
  { time: "01:13", title: "Overdrive", meta: "Final lane" }
];

const commandCards = [
  {
    label: "Pressure",
    value: "84%",
    detail: "Lane control",
    color: "from-[#4dfcff] to-[#71ffb8]"
  },
  {
    label: "Combo",
    value: "12x",
    detail: "Chain stable",
    color: "from-[#ff2d6f] to-[#ff7a18]"
  },
  {
    label: "Momentum",
    value: "+31",
    detail: "Last 30 sec",
    color: "from-[#ffd166] to-[#4dfcff]"
  }
];

const pulseDots = [
  { left: "16%", top: "28%", delay: 0 },
  { left: "38%", top: "64%", delay: 0.4 },
  { left: "63%", top: "35%", delay: 0.8 },
  { left: "82%", top: "58%", delay: 1.2 }
];

const panelVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: (index = 0) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: index * 0.08,
      duration: 0.72,
      ease: [0.22, 1, 0.36, 1] as const
    }
  })
};

export default function MatchInterface() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      id="scene"
      className="relative isolate overflow-hidden bg-[#050616] px-5 py-24 text-white sm:px-8 lg:px-12"
      initial={prefersReducedMotion ? false : "hidden"}
      whileInView="visible"
      viewport={{ once: true, amount: 0.18 }}
    >
      <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#03040d] to-transparent" />
      <div className="match-backplane absolute inset-0 opacity-70" />
      <div className="neon-grid absolute inset-0 opacity-[0.18]" />
      <div className="scanline-overlay absolute inset-0 opacity-25" />

      <div className="relative mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.86fr_1.14fr] lg:items-end">
        <motion.div variants={panelVariants} custom={0}>
          <p className="mb-5 text-xs font-black uppercase tracking-[0.24em] text-[#4dfcff]">
            Match interface
          </p>
          <h2 className="max-w-2xl text-4xl font-black uppercase leading-[0.98] tracking-0 text-white sm:text-5xl lg:text-6xl">
            Broadcast layer, in motion.
          </h2>
        </motion.div>

        <motion.div
          className="grid gap-3 sm:grid-cols-3"
          variants={panelVariants}
          custom={1}
        >
          {matchStats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="relative overflow-hidden rounded-[8px] border border-white/[0.12] bg-white/[0.055] px-4 py-4 shadow-[0_24px_70px_rgba(0,0,0,0.24)] backdrop-blur-xl"
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : { y: -4, borderColor: "rgba(77,252,255,0.42)" }
              }
              transition={{ duration: 0.25 }}
            >
              <motion.span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#4dfcff] to-transparent"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { x: ["-70%", "70%", "-70%"], opacity: [0.25, 0.9, 0.25] }
                }
                transition={{
                  duration: 3.4 + index * 0.4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <p className="text-[0.65rem] font-black uppercase tracking-[0.24em] text-[#d9fbff]/56">
                {stat.label}
              </p>
              <p className="mt-2 text-2xl font-black uppercase tracking-[0.08em] text-white">
                {stat.value}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="relative mx-auto mt-14 grid max-w-6xl gap-4 lg:grid-cols-[1.28fr_0.72fr]">
        <motion.div
          className="relative overflow-hidden rounded-[8px] border border-[#4dfcff]/18 bg-[#070919]/82 p-4 shadow-[0_30px_100px_rgba(0,0,0,0.34)] backdrop-blur-2xl sm:p-5"
          variants={panelVariants}
          custom={2}
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[#4dfcff] shadow-[0_0_18px_rgba(77,252,255,0.9)]" />
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#d9fbff]/70">
                Arena feed
              </p>
            </div>
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 text-center">
              <p className="text-sm font-black uppercase tracking-[0.12em] text-[#4dfcff]">
                Cyan
              </p>
              <p className="text-2xl font-black text-white sm:text-3xl">07:05</p>
              <p className="text-sm font-black uppercase tracking-[0.12em] text-[#ff7a18]">
                Flux
              </p>
            </div>
          </div>

          <div className="match-field relative aspect-[16/10] min-h-[320px] overflow-hidden rounded-[8px] border border-white/[0.08] bg-[#040713]">
            <div className="match-grid-field absolute inset-0" />
            <div className="match-scan-sweep absolute inset-0" />
            <div className="absolute inset-x-5 top-1/2 h-px bg-[#4dfcff]/24" />
            <div className="absolute inset-y-5 left-1/2 w-px bg-[#ff2d6f]/20" />

            {laneSignals.map((lane, index) => (
              <div
                key={lane.label}
                className="match-lane absolute left-5 right-5 h-12 rounded-[8px] border border-white/[0.08] bg-black/[0.2]"
                style={{
                  top: `${22 + index * 23}%`,
                  "--lane-speed": lane.speed,
                  "--lane-delay": lane.delay
                } as CSSProperties}
              >
                <div
                  className="h-full rounded-[8px] bg-gradient-to-r from-[#4dfcff]/20 via-[#ff2d6f]/14 to-[#ff7a18]/20"
                  style={{ width: lane.value }}
                />
                <div className="absolute inset-0 flex items-center justify-between px-4">
                  <span className="text-[0.66rem] font-black uppercase tracking-[0.22em] text-white/62">
                    {lane.label}
                  </span>
                  <span className="text-xs font-black text-[#4dfcff]">{lane.value}</span>
                </div>
              </div>
            ))}

            {pulseDots.map((dot, index) => (
              <motion.span
                key={`${dot.left}-${dot.top}`}
                aria-hidden="true"
                className="absolute h-3 w-3 rounded-full border border-[#4dfcff]/80 bg-[#4dfcff]/40 shadow-[0_0_22px_rgba(77,252,255,0.75)]"
                style={{ left: dot.left, top: dot.top }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        scale: [1, 2.8, 1],
                        opacity: [0.88, 0.18, 0.88]
                      }
                }
                transition={{
                  duration: 2.6,
                  delay: dot.delay,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <span className="absolute left-1/2 top-1/2 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#4dfcff]/18" />
              </motion.span>
            ))}

            <motion.div
              aria-hidden="true"
              className="absolute bottom-6 left-6 right-6 h-16 overflow-hidden rounded-[8px] border border-[#ff7a18]/18 bg-black/[0.32] px-4 py-3"
              animate={
                prefersReducedMotion
                  ? undefined
                  : { borderColor: ["rgba(255,122,24,0.18)", "rgba(77,252,255,0.34)", "rgba(255,122,24,0.18)"] }
              }
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            >
              <div className="flex h-full items-end gap-2">
                {Array.from({ length: 18 }).map((_, index) => (
                  <span
                    key={index}
                    className="match-frequency-bar flex-1 rounded-t-[3px] bg-gradient-to-t from-[#ff2d6f] via-[#ff7a18] to-[#4dfcff]"
                    style={
                      {
                        "--bar-height": `${22 + ((index * 17) % 44)}%`,
                        "--bar-delay": `${index * -0.11}s`
                      } as CSSProperties
                    }
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>

        <motion.aside
          className="grid gap-4"
          variants={panelVariants}
          custom={3}
        >
          <div className="rounded-[8px] border border-[#ff2d6f]/18 bg-white/[0.055] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.24)] backdrop-blur-xl">
            <div className="mb-5 flex items-center justify-between gap-3">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-[#d9fbff]/64">
                Event stack
              </p>
              <motion.span
                className="rounded-full border border-[#4dfcff]/28 px-3 py-1 text-[0.62rem] font-black uppercase tracking-[0.18em] text-[#4dfcff]"
                animate={prefersReducedMotion ? undefined : { opacity: [0.58, 1, 0.58] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              >
                Syncing
              </motion.span>
            </div>

            <div className="space-y-3">
              {eventFeed.map((event, index) => (
                <motion.div
                  key={`${event.time}-${event.title}`}
                  className="grid grid-cols-[3.75rem_1fr] gap-3 rounded-[8px] border border-white/[0.08] bg-black/[0.22] p-3"
                  initial={prefersReducedMotion ? false : { opacity: 0, x: 18 }}
                  whileInView={prefersReducedMotion ? undefined : { opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ delay: 0.2 + index * 0.08, duration: 0.46 }}
                >
                  <p className="text-xs font-black text-[#ff7a18]">{event.time}</p>
                  <div>
                    <p className="text-sm font-black uppercase text-white">{event.title}</p>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#d9fbff]/45">
                      {event.meta}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {commandCards.map((card, index) => (
              <motion.div
                key={card.label}
                className="group rounded-[8px] border border-white/[0.1] bg-white/[0.055] p-4 shadow-[0_24px_80px_rgba(0,0,0,0.22)] backdrop-blur-xl"
                whileHover={
                  prefersReducedMotion
                    ? undefined
                    : { y: -5, borderColor: "rgba(77,252,255,0.34)" }
                }
                transition={{ duration: 0.24 }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[0.65rem] font-black uppercase tracking-[0.22em] text-[#d9fbff]/52">
                      {card.label}
                    </p>
                    <p className="mt-2 text-3xl font-black uppercase text-white">
                      {card.value}
                    </p>
                  </div>
                  <span className={`h-10 w-10 rounded-[8px] bg-gradient-to-br ${card.color} opacity-80 shadow-[0_0_24px_rgba(77,252,255,0.18)] transition duration-300 group-hover:scale-110`} />
                </div>
                <p className="mt-4 text-xs font-black uppercase tracking-[0.18em] text-[#d9fbff]/54">
                  {card.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.aside>
      </div>
    </motion.section>
  );
}
