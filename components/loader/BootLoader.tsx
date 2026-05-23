"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function BootLoader() {
  const [startCollapse, setStartCollapse] = useState(false);
  const [showPulse, setShowPulse] = useState(false);
  const [startExit, setStartExit] = useState(false);
  const [hideLoader, setHideLoader] = useState(false);

  useEffect(() => {
    const collapseTimer = setTimeout(() => {
      setStartCollapse(true);
    }, 2400);

    const pulseTimer = setTimeout(() => {
      setShowPulse(true);
    }, 4000); // 1.6s after collapse starts

    const exitTimer = setTimeout(() => {
      setStartExit(true);
    }, 6200);

    const endTimer = setTimeout(() => {
      setHideLoader(true);
    }, 7000);

    return () => {
      clearTimeout(collapseTimer);
      clearTimeout(pulseTimer);
      clearTimeout(exitTimer);
      clearTimeout(endTimer);
    };
  }, []);

  if (hideLoader) return null;

  return (
    <motion.div
      className="fixed inset-0 z-[999] flex items-center justify-center bg-black overflow-hidden select-none"
      initial={{ opacity: 1 }}
      animate={{
        opacity: startExit ? 0 : 1,
      }}
      transition={{
        duration: 0.8,
        ease: "easeInOut",
      }}
    >
      {/* Ambient Background */}
      <motion.div
        className="absolute w-[900px] h-[900px] rounded-full bg-red-700/10 blur-3xl pointer-events-none"
        animate={{
          scale: [1, 1.1, 1],
          opacity: [0.2, 0.45, 0.2],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
        }}
      />

      {/* Main Logo Container */}
      <motion.div
        className="relative flex items-center justify-center [--shift-x:95px] md:[--shift-x:260px] [--slide-x:-200px] md:[--slide-x:-550px]"
        animate={{
          x: startCollapse ? "var(--shift-x)" : 0,
        }}
        transition={{
          duration: 1.6,
          ease: [0.16, 1, 0.3, 1], // premium easeOutExpo for buttery smooth movement
        }}
      >
        {/* Whole Word container */}
        <div className="relative flex items-center">
          
          {/* D Wrapper (holds both D and its aligned Pulse) */}
          <div className="relative flex items-center justify-center">
            
            {/* D */}
            <motion.span
              className="relative z-20 text-red-600 text-7xl md:text-[12rem] font-black"
              initial={{
                opacity: 0,
                scale: 1.15,
                filter: "blur(20px)",
              }}
              animate={{
                opacity: 1,
                scale: 1,
                filter: "blur(0px)",
              }}
              transition={{
                duration: 1.8,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              D
            </motion.span>

            {/* Pulse centered perfectly on D */}
            {showPulse && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-30">
                {/* Glow */}
                <motion.div
                  className="absolute w-72 h-72 rounded-full bg-red-600/25 blur-3xl"
                  animate={{
                    scale: [1, 1.5, 1],
                    opacity: [0.2, 0.8, 0.2],
                  }}
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                  }}
                />

                {/* Ring */}
                <motion.div
                  className="absolute w-[350px] h-[350px] rounded-full border border-red-600/20"
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                {/* Sweep */}
                <motion.div
                  className="absolute w-[200%] h-[2px] bg-red-600 opacity-40"
                  initial={{
                    x: "-100%",
                    rotate: -12,
                  }}
                  animate={{
                    x: "100%",
                  }}
                  transition={{
                    duration: 1.8,
                    ease: "easeInOut",
                  }}
                />
              </div>
            )}
          </div>

          {/* HAKSH Wrapper (overflow-hidden clips HAKSH as it slides left behind D) */}
          <div className="overflow-hidden relative flex items-center">
            <motion.span
              className="block text-red-600 text-7xl md:text-[12rem] font-black"
              initial={{
                opacity: 0,
                filter: "blur(20px)",
              }}
              animate={{
                opacity: startCollapse ? 0 : 1,
                filter: startCollapse ? "blur(10px)" : "blur(0px)",
                x: startCollapse ? "var(--slide-x)" : 0,
              }}
              transition={{
                opacity: { duration: 1.2, ease: "easeInOut" },
                filter: { duration: 1.2, ease: "easeInOut" },
                x: { duration: 1.6, ease: [0.16, 1, 0.3, 1] },
              }}
            >
              HAKSH
            </motion.span>
          </div>

        </div>

      </motion.div>

      {/* Cinematic Fade (Background Darkening overlay) */}
      <motion.div
        className="absolute inset-0 bg-black pointer-events-none"
        initial={{ opacity: 0 }}
        animate={{
          opacity: [0, 0, 0.25],
        }}
        transition={{
          duration: 2,
          delay: 4.8,
        }}
      />
    </motion.div>
  );
}