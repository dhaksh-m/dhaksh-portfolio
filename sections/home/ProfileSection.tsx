"use client";

import ProfileCard from "@/components/profile/ProfileCard";
import { profiles } from "@/data/profiles";
import { motion } from "framer-motion";

export default function ProfileSection() {
  return (
    <section className="relative z-10 px-6 md:px-16 pt-32 pb-82">

      {/* Section Heading */}
      <motion.div
        initial={{
          opacity: 0,
          y: 40,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1,
        }}
        viewport={{ once: true }}
        className="mb-14"
      >
        <h2 className="text-4xl md:text-5xl font-black text-white">
          EXPLORE
          <span className="text-red-600">
            {" "}MY WORLD
          </span>
        </h2>

        <p className="mt-4 text-gray-400 tracking-wide max-w-3xl">
          A glimpse into my passions, projects, and pursuits —
          from tech and creativity to personal growth and beyond.
        </p>
      </motion.div>

      {/* Cards */}
      <div className="mt-55 mb-40 flex flex-wrap justify-center gap-10">
        {profiles.map((profile) => (
          <ProfileCard
            key={profile.id}
            title={profile.title}
            subtitle={profile.subtitle}
            image={profile.image}
            href={profile.href}
          />
        ))}
      </div>

    {/* Bottom Cinematic Space */}
      <div className="h-40" />

    </section>
  );
}