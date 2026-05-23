"use client";

import BootLoader from "@/components/loader/BootLoader";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">
      
      {/* Boot Animation */}
      <BootLoader />

      {/* Ambient Background */}
      <div className="absolute inset-0 cinematic-bg" />

      {/* Landing Page */}
      <section className="relative z-10 h-screen flex flex-col items-center justify-center">
        
        <h1 className="text-7xl md:text-9xl font-black tracking-[0.4em] text-red-600">
          DHAKSH
        </h1>

        <p className="mt-6 text-gray-400 tracking-[0.3em] text-sm md:text-lg">
          CINEMATIC PORTFOLIO EXPERIENCE
        </p>

      </section>
    </main>
  );
}