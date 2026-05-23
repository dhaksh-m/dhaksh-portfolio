"use client";

import { motion } from "framer-motion";

export default function AboutSection() {
  return (
    <section className="relative z-10 py-24 md:py-32 px-6 md:px-20 overflow-hidden">

      {/* Ambient Glow */}
      <div className="absolute left-[-200px] top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-700/10 blur-3xl rounded-full" />

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{
            opacity: 0,
            x: -60,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 1.2,
          }}
          viewport={{ once: true }}
        >

          {/* Heading */}
          <h2 className="
            text-5xl
            md:text-7xl
            font-black
            leading-[1.05]
            tracking-tight
            text-white
          ">
            BUILT TO <br />

            <span className="text-red-600">
              CREATE.
            </span>
          </h2>

          {/* Description */}
          <p className="
            mt-8
            text-gray-400
            text-lg
            leading-relaxed
            max-w-2xl
          ">
            I’m an engineering student passionate about technology,
            innovation, and hands-on learning. I enjoy building
            immersive digital experiences, experimenting with AI,
            and transforming ideas into impactful solutions —
            from circuits to code, and from prototypes to products.
          </p>
            <div className="h-20" />
        </motion.div>

        {/* RIGHT CARDS */}
        <motion.div
          initial={{
            opacity: 0,
            x: 60,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 1.2,
          }}
          viewport={{ once: true }}
          className="grid grid-cols-2 gap-6"
        >

          {/* CARD 1 */}
          <div className="
            bg-white/5
            border
            border-red-900/20
            rounded-3xl
            p-8
            backdrop-blur-xl
            hover:border-red-600/30
            transition
            duration-500
          ">
            <h3 className="text-5xl font-black text-red-600">
              5+
            </h3>

            <p className="mt-4 text-gray-400 tracking-wide">
              Projects Built
            </p>
          </div>

          {/* CARD 2 */}
          <div className="
            bg-white/5
            border
            border-red-900/20
            rounded-3xl
            p-8
            backdrop-blur-xl
            hover:border-red-600/30
            transition
            duration-500
          ">
            <h3 className="text-5xl font-black text-red-600">
              AI
            </h3>

            <p className="mt-4 text-gray-400 tracking-wide">
              Focused Development
            </p>
          </div>

          {/* CARD 3 */}
          <div className="
            bg-white/5
            border
            border-red-900/20
            rounded-3xl
            p-8
            backdrop-blur-xl
            hover:border-red-600/30
            transition
            duration-500
          ">
            <h3 className="text-4xl md:text-5xl font-black text-red-600">
              TENACIOUS
            </h3>

            <p className="mt-4 text-gray-400 tracking-wide">
              Jack of All Trades
            </p>
          </div>

          {/* CARD 4 */}
          <div className="
            bg-white/5
            border
            border-red-900/20
            rounded-3xl
            p-8
            backdrop-blur-xl
            hover:border-red-600/30
            transition
            duration-500
          ">
            <h3 className="text-5xl font-black text-red-600">
              TECH
            </h3>

            <p className="mt-4 text-gray-400 tracking-wide">
              Creative Innovation
            </p>
          </div>

        </motion.div>

      </div>
    </section>
  );
}