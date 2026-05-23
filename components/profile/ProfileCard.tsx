"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface ProfileCardProps {
  title: string;
  subtitle: string;
  href: string;
  image: string;
}

export default function ProfileCard({
  title,
  subtitle,
  href,
  image,
}: ProfileCardProps) {
  return (
    <Link href={href}>
      <motion.div
        initial={{
          opacity: 0,
          y: 40,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        whileHover={{
          scale: 1.04,
          y: -10,
        }}
        transition={{
          type: "spring",
          stiffness: 180,
          damping: 18,
        }}
        className="
          relative
          w-[280px]
          h-[340px]
          rounded-3xl
          overflow-hidden
          cursor-pointer
          group
        "
      >

        {/* Background Image */}
        <motion.div
          whileHover={{
            scale: 1.08,
          }}
          transition={{
            duration: 0.8,
          }}
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url(${image})`,
          }}
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/60 group-hover:bg-black/45 transition duration-500" />

        {/* Red Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-red-900/20" />

        {/* Glow */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-red-600/10 blur-2xl transition duration-500" />

        {/* Content */}
        <div className="relative z-10 h-full flex flex-col justify-end p-8">

          <h2 className="text-4xl font-black text-white">
            {title}
          </h2>

          <p className="mt-2 text-gray-300 tracking-wide">
            {subtitle}
          </p>

        </div>

      </motion.div>
    </Link>
  );
}