"use client";

import BootLoader from "@/components/loader/BootLoader";
import HeroSection from "@/sections/home/HeroSection";
import AboutSection from "@/sections/home/AboutSection";
import ProfileSection from "@/sections/home/ProfileSection";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="relative overflow-hidden bg-black text-white">

      {/* Boot Animation */}
      <BootLoader />

      {/* Background */}
      <div className="absolute inset-0 cinematic-bg" />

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
    left-1/2
    -translate-x-1/2
    w-[900px]
    h-[900px]
    bg-red-700/10
    blur-3xl
    rounded-full
  "
/>
      {/* HERO */}
      <section className="relative z-10 min-h-[85vh] flex items-center justify-center px-6">
        <HeroSection />
      </section>

      {/* ABOUT */}
      <AboutSection />

      {/* PROFILE SECTION */}
      <ProfileSection />

    </main>
  );
}