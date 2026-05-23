"use client";

import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";

export default function HeroSection() {

  const { scrollY } = useScroll();

  const y = useTransform(
    scrollY,
    [0, 500],
    [0, 180]
  );

  const opacity = useTransform(
    scrollY,
    [0, 400],
    [1, 0.2]
  );

  return (
    <motion.section
      style={{
        y,
        opacity,
      }}
      className="
        relative
        flex
        flex-col
        items-center
        justify-center
        text-center
      "
    >

      {/* Main Title */}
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
          text-[5rem]
          md:text-[10rem]
          font-black
          tracking-[0.25em]
          text-red-600
          leading-none
        "
      >
        DHAKSH
      </motion.h1>

      {/* Tagline */}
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
          delay: 0.4,
          duration: 1,
        }}
        className="
          mt-6
          text-sm
          md:text-lg
          tracking-[0.4em]
          uppercase
          text-gray-400
        "
      >
        Building ideas into immersive experiences
      </motion.p>

    </motion.section>
  );
}