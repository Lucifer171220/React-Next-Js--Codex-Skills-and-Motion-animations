"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";

const HERO_VIDEO_SRC = "/videos/neon-gameplay-video-layout.mp4";

const particles = [
  { left: "8%", top: "22%", size: 2, delay: 0.2, duration: 4.8 },
  { left: "16%", top: "68%", size: 3, delay: 1.2, duration: 5.6 },
  { left: "27%", top: "36%", size: 2, delay: 0.7, duration: 6.1 },
  { left: "39%", top: "18%", size: 4, delay: 1.8, duration: 5.2 },
  { left: "52%", top: "74%", size: 2, delay: 0.9, duration: 6.5 },
  { left: "66%", top: "28%", size: 3, delay: 2.3, duration: 4.9 },
  { left: "79%", top: "57%", size: 2, delay: 1.4, duration: 6.8 },
  { left: "91%", top: "34%", size: 4, delay: 0.5, duration: 5.4 }
];

const movingWords = [
  "Overdrive",
  "Combo",
  "Boost",
  "Ultra",
  "Respawn",
  "Victory",
  "Next Level"
];

const hudStats = [
  { label: "Mode", value: "Neon Run" },
  { label: "Signal", value: "Live" },
  { label: "Frame", value: "120 FPS" }
];

export default function NeonHero() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isMetadataReady, setIsMetadataReady] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const [hasVideoError, setHasVideoError] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  const particleNodes = useMemo(
    () =>
      particles.map((particle, index) => (
        <motion.span
          key={`${particle.left}-${particle.top}`}
          className="absolute rounded-full bg-[#4dfcff] shadow-[0_0_18px_rgba(77,252,255,0.9)]"
          style={{
            left: particle.left,
            top: particle.top,
            width: particle.size,
            height: particle.size
          }}
          animate={
            prefersReducedMotion
              ? { opacity: 0.3 }
              : {
                  y: [0, -22 - index, 0],
                  x: [0, index % 2 === 0 ? 16 : -16, 0],
                  opacity: [0.14, 0.88, 0.18]
                }
          }
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      )),
    [prefersReducedMotion]
  );

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isMetadataReady) {
      return;
    }

    video.muted = true;
    video.loop = true;
    void video.play().catch(() => undefined);
  }, [isMetadataReady]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) {
      return;
    }

    if (video.readyState >= HTMLMediaElement.HAVE_METADATA) {
      handleVideoReady();
      return;
    }

    video.load();
  }, []);

  useEffect(() => {
    if (isMetadataReady || hasVideoError) {
      setShowLoader(false);
      return;
    }

    const timeout = window.setTimeout(() => {
      setShowLoader(false);
    }, 2600);

    return () => window.clearTimeout(timeout);
  }, [hasVideoError, isMetadataReady]);

  const handleVideoReady = () => {
    setIsMetadataReady(true);
    setShowLoader(false);
  };

  const handleVideoError = () => {
    setHasVideoError(true);
    setShowLoader(false);
  };

  return (
    <section className="relative h-[100svh] min-h-[560px] overflow-hidden bg-[#03040d] text-white sm:min-h-[640px]">
      <video
        key={HERO_VIDEO_SRC}
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src={HERO_VIDEO_SRC}
        muted
        playsInline
        preload="auto"
        autoPlay
        loop
        aria-hidden="true"
        onLoadedMetadata={handleVideoReady}
        onLoadedData={handleVideoReady}
        onCanPlay={handleVideoReady}
        onError={handleVideoError}
      />

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_34%,rgba(77,252,255,0.22),transparent_26%),radial-gradient(circle_at_20%_74%,rgba(255,45,111,0.22),transparent_32%),linear-gradient(90deg,rgba(2,4,14,0.88),rgba(8,10,25,0.42)_46%,rgba(3,4,12,0.78))]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(3,4,13,0.38),transparent_40%,rgba(3,4,13,0.9))]" />
      <div className="neon-grid absolute inset-0 opacity-45" />
      <div className="scanline-overlay absolute inset-0 opacity-35" />

      <motion.div
        aria-hidden="true"
        className="absolute -right-28 top-16 z-10 h-80 w-80 rounded-full bg-[#4dfcff]/20 blur-3xl"
        animate={prefersReducedMotion ? undefined : { scale: [0.9, 1.18, 0.9] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="absolute -left-28 bottom-16 z-10 h-96 w-96 rounded-full bg-[#ff2d6f]/20 blur-3xl"
        animate={prefersReducedMotion ? undefined : { x: [-16, 22, -16] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div
        aria-hidden="true"
        className="cyber-mist cyber-mist-one"
        animate={prefersReducedMotion ? undefined : { x: ["-8%", "8%", "-8%"] }}
        transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="cyber-mist cyber-mist-two"
        animate={prefersReducedMotion ? undefined : { x: ["7%", "-7%", "7%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      <div aria-hidden="true" className="absolute inset-0 z-20">
        {particleNodes}
      </div>

      <motion.div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-[12%] z-[25] overflow-hidden py-3 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]"
        animate={prefersReducedMotion ? undefined : { opacity: [0.76, 1, 0.78] }}
        transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="motion-word-track flex w-max items-center gap-4 whitespace-nowrap">
          {[...movingWords, ...movingWords, ...movingWords].map((word, index) => (
            <span
              key={`${word}-${index}`}
              className="rounded-full border border-[#4dfcff]/25 bg-black/[0.34] px-4 py-2 text-xs font-black uppercase tracking-[0.32em] text-transparent shadow-[0_0_32px_rgba(77,252,255,0.18)] backdrop-blur-xl [background-image:linear-gradient(90deg,#ff2d6f,#ff7a18_36%,#4dfcff_76%)] [background-clip:text] sm:px-5 sm:text-sm"
            >
              {word}
            </span>
          ))}
        </div>
      </motion.div>

      {showLoader && (
        <div className="pointer-events-none absolute inset-0 z-40 grid place-items-center bg-[#03040d]/90 backdrop-blur-sm">
          <div className="rounded-[8px] border border-[#4dfcff]/25 bg-black/50 px-5 py-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#d9fbff] shadow-[0_0_40px_rgba(77,252,255,0.2)] backdrop-blur-xl">
            Loading arena
          </div>
        </div>
      )}

      <motion.div
        className="relative z-30 flex h-full items-center px-5 sm:px-8 lg:px-12"
        initial={prefersReducedMotion ? false : { opacity: 0, y: 28, scale: 0.98 }}
        animate={prefersReducedMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="relative max-w-5xl">
          <motion.div
            aria-hidden="true"
            className="absolute -left-8 top-1/2 -z-10 h-64 w-64 -translate-y-1/2 rounded-full bg-[#ff2d6f]/20 blur-3xl sm:h-80 sm:w-80"
            animate={prefersReducedMotion ? undefined : { x: ["-10%", "18%", "-10%"] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="mb-6 flex flex-wrap gap-3">
            {hudStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-[8px] border border-white/[0.14] bg-black/[0.34] px-4 py-2 shadow-[0_0_24px_rgba(77,252,255,0.12)] backdrop-blur-xl"
              >
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.22em] text-[#4dfcff]/70">
                  {stat.label}
                </p>
                <p className="mt-1 text-sm font-black uppercase tracking-[0.12em] text-white">
                  {stat.value}
                </p>
              </div>
            ))}
          </div>

          <p className="mb-5 text-xs font-black uppercase tracking-[0.28em] text-[#4dfcff] sm:text-sm">
            Live gameplay interface
          </p>
          <h1 className="max-w-5xl text-5xl font-black uppercase leading-[0.9] tracking-0 text-white drop-shadow-[0_0_34px_rgba(77,252,255,0.36)] sm:text-7xl lg:text-8xl">
            Neon Velocity
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-[#d9fbff]/82 sm:text-xl sm:leading-9">
            A high-energy gaming hero with autoplay video, reactive HUD layers,
            glowing motion trails, and arcade-grade interface polish.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
            <motion.a
              href="#scene"
              className="group inline-flex h-[3.25rem] w-fit items-center justify-center rounded-full border border-[#4dfcff]/40 bg-[#4dfcff]/12 px-6 py-4 text-sm font-black uppercase tracking-[0.1em] text-white shadow-[0_0_38px_rgba(77,252,255,0.2)] backdrop-blur-xl transition duration-300 hover:border-[#ff2d6f]/60 hover:bg-[#ff2d6f]/16 focus:outline-none focus:ring-2 focus:ring-[#4dfcff]/70 focus:ring-offset-2 focus:ring-offset-[#03040d]"
              whileHover={prefersReducedMotion ? undefined : { y: -3, scale: 1.035 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            >
              Enter the Arena
              <span className="ml-3 h-px w-7 origin-left bg-[#4dfcff] transition-transform duration-300 group-hover:scale-x-125" />
            </motion.a>
            <motion.div
              className="rounded-[8px] border border-[#ff2d6f]/28 bg-black/[0.36] px-4 py-3 text-xs font-black uppercase tracking-[0.18em] text-[#f7e8ff]/70 backdrop-blur-xl"
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      borderColor: [
                        "rgba(255,45,111,0.28)",
                        "rgba(77,252,255,0.48)",
                        "rgba(255,45,111,0.28)"
                      ]
                    }
              }
              transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            >
              Autoplay gameplay loop
            </motion.div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
