"use client";

import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

export default function TechHero() {

  const { scrollY } = useScroll();

  const y = useTransform(
    scrollY,
    [0, 500],
    [0, 120]
  );

  const opacity = useTransform(
    scrollY,
    [0, 400],
    [1, 0.3]
  );

  return (
    <motion.section
      style={{
        y,
        opacity,
      }}
      className="
        relative
        w-full
        overflow-hidden

        pt-4
        pb-0
      "
    >

      {/* Main Hero Container */}
      <div
        className="
          relative
          w-full

          rounded-[36px]
          overflow-hidden

          border
          border-red-900/40

          bg-black
        "
      >

        {/* Ambient Glow */}
        <motion.div
          animate={{
            x: [0, 40, -30, 0],
            y: [0, -20, 30, 0],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="
            absolute
            top-[-200px]
            right-[-100px]
            w-[700px]
            h-[700px]
            bg-red-700/20
            blur-3xl
            rounded-full
          "
        />

        {/* Background */}
        <div className="absolute inset-0 cinematic-bg" />

        {/* Grid Overlay */}
        <div
          className="
            absolute
            inset-0
            opacity-[0.08]
          "
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Content */}
        <div
          className="
            relative
            z-10

            px-8
            md:px-14
            xl:px-20

            pt-10
            pb-10
          "
        >

          {/* Small Label */}
          <motion.p
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1,
            }}
            className="
              uppercase
              tracking-[0.4em]
              text-gray-400
              text-sm
              mb-6
            "
          >
            • TECH • DEVELOPMENT • INNOVATION
          </motion.p>

          {/* Main Heading */}
          <motion.h1
            initial={{
              opacity: 0,
              y: 40,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 1.2,
            }}
            className="
              text-[4rem]
              md:text-[7rem]
              xl:text-[8rem]

              leading-[0.9]
              font-black
              tracking-tight
              text-white
            "
          >
            BUILDING <br />

            <span className="text-red-600">
              DIGITAL
            </span>

            <br />

            EXPERIENCES.
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{
              opacity: 0,
              y: 30,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.4,
              duration: 1,
            }}
            className="
              mt-6
              max-w-2xl
              text-lg
              text-gray-400
              leading-relaxed
            "
          >
            Exploring AI, immersive interfaces, intelligent systems,
            and cinematic web experiences through experimental
            engineering and creative technology.
          </motion.p>

        </div>
      </div>

    </motion.section>
  );
}