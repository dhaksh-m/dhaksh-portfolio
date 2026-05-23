"use client";

import { motion } from "framer-motion";
import { div } from "motion/react-m";
import Container from "@/components/layout/Container";

export default function FeaturedProject() {
  return (
    <section className="relative z-10 pt-10 pb-28">
  <Container>
    <div className="max-w-[1600px] mx-auto"></div>

      {/* Outer Border */}
      <div className="
        border
        border-red-600/40
        rounded-[36px]
        p-8
        md:p-10
        bg-black/40
        backdrop-blur-2xl
        shadow-[0_0_80px_rgba(255,0,0,0.08)]
      ">

        {/* Featured Label */}
        <div className="mb-8">
          <div className="
            inline-flex
            items-center
            px-5
            py-2
            rounded-full
            border
            border-red-500/40
            bg-red-500/10
            shadow-[0_0_25px_rgba(255,0,0,0.2)]
          ">
            <p className="
              text-xs
              uppercase
              tracking-[0.35em]
              text-red-300
            ">
              Featured Project
            </p>
          </div>
        </div>

        {/* Main Layout */}
<div className="
  grid
  lg:grid-cols-[0.9fr_1.1fr]
  gap-24
  items-center
  min-h-[720px]
  px-6
  md:px-10
">

  {/* LEFT CONTENT */}
  <div className="
    flex
    flex-col
    justify-center
    max-w-[620px]
  ">

    {/* MINI LABEL */}
    <div className="
      inline-flex
      w-fit
      items-center
      px-5
      py-2
      rounded-full
      bg-red-600/15
      border
      border-red-500/20
      mb-10
      shadow-[0_0_25px_rgba(255,0,0,0.15)]
    ">
      <p className="
        text-xs
        uppercase
        tracking-[0.3em]
        text-red-300
        font-medium
      ">
        ✦ MOST IMMERSIVE BUILD
      </p>
    </div>

    {/* STACK */}
    <p className="
      uppercase
      tracking-[0.45em]
      text-gray-500
      text-sm
      mb-8
    ">
      NEXT.JS • MEMORY • STORYTELLING
    </p>

    {/* TITLE */}
    <h1 className="
      text-[6rem]
      md:text-[7rem]
      font-black
      leading-[0.88]
      text-white
      tracking-[-0.04em]
    ">
      MEMORY
      <br />
      LANE
    </h1>

    {/* DESCRIPTION */}
    <p className="
      mt-10
      text-[1.15rem]
      leading-[2]
      text-gray-300
      max-w-[620px]
    ">
      Memory Lane is a cinematic digital archive
      designed to preserve college memories through
      immersive storytelling, media collections,
      heartfelt messages, and emotionally driven
      interaction design.
    </p>

    {/* BUTTONS */}
    <div className="
      mt-14
      flex
      flex-col
      gap-5
      w-fit
    ">

      {/* WEBSITE BUTTON */}
      <a
        href="https://memory-lane-class-of-25-29.vercel.app/"
        target="_blank"
        className="
          group
          relative
          overflow-hidden
          inline-flex
          items-center
          justify-center
          px-10
          py-5
          rounded-2xl
          bg-red-600
          text-white
          font-semibold
          text-lg
          transition-all
          duration-300
          hover:scale-[1.02]
          shadow-[0_0_45px_rgba(255,0,0,0.35)]
          min-w-[320px]
        "
      >

        {/* Glow */}
        <div className="
          absolute
          inset-0
          bg-gradient-to-r
          from-red-400
          to-red-700
          opacity-0
          group-hover:opacity-100
          transition
        " />

        <span className="relative z-10">
          ↗ OPEN WEBPAGE
        </span>

      </a>

      {/* GITHUB BUTTON */}
      <a
        href="https://github.com/dhaksh-m/memory-lane"
        target="_blank"
        className="
          inline-flex
          items-center
          justify-center
          px-10
          py-5
          rounded-2xl
          border
          border-white/15
          bg-black/40
          backdrop-blur-2xl
          text-white
          font-medium
          text-lg
          hover:bg-white/5
          transition-all
          duration-300
          min-w-[320px]
        "
      >
        ⬡ GITHUB REPOSITORY
      </a>

    </div>

  </div>

  {/* RIGHT IMAGE */}
  <motion.div
    whileHover={{
      scale: 1.015,
    }}
    transition={{
      duration: 0.5,
    }}
    className="
      relative
      flex
      items-center
      justify-center
    "
  >

    {/* Ambient Glow */}
    <div className="
      absolute
      w-[90%]
      h-[90%]
      bg-red-600/20
      blur-[120px]
      rounded-full
    " />

    {/* Frame */}
    <div className="
      relative
      rounded-[32px]
      overflow-hidden
      border
      border-red-500/20
      bg-black
      shadow-[0_0_80px_rgba(255,0,0,0.18)]
      w-full
      max-w-[850px]
    ">

      {/* Image */}
      <img
        src="/images/featured/memory-lane.jpg"
        alt="Memory Lane"
        className="
          w-full
          aspect-video
          object-cover
        "
      />

    </div>

  </motion.div>

</div>  

        </div>  
          </Container>      
    </section>  
    );  
}