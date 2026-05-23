"use client";

import { motion } from "framer-motion";
import { GithubProject } from "@/types/github";

interface Props {
  project: GithubProject;
}

export default function ProjectCard({
  project,
}: Props) {

  return (
    <motion.div
      whileHover={{
        y: -10,
      }}
      transition={{
        type: "spring",
        stiffness: 200,
        damping: 18,
      }}
      className="
        group
        relative
        overflow-hidden
        rounded-[28px]
        border
        border-white/10
        bg-black/40
        backdrop-blur-2xl
      "
    >

      {/* Image */}
      <div className="
        relative
        overflow-hidden
        aspect-video
      ">

        <img
          src="/images/projects/project-placeholder.jpg"
          alt={project.name}
          className="
            w-full
            h-full
            object-cover
            group-hover:scale-105
            transition
            duration-700
          "
        />

        {/* Overlay */}
        <div className="
          absolute
          inset-0
          bg-gradient-to-t
          from-black
          via-black/20
          to-transparent
        " />

      </div>

      {/* Content */}
      <div className="p-6">

        {/* Title */}
        <h2 className="
          text-3xl
          font-black
          text-white
        ">
          {project.name}
        </h2>

        {/* Description */}
        <p className="
          mt-3
          text-gray-400
          leading-relaxed
          line-clamp-2
        ">
          {project.description ||
            "Experimental project exploring intelligent systems and immersive digital experiences."
          }
        </p>

        {/* Bottom */}
        <div className="
          mt-6
          flex
          items-center
          justify-between
        ">

          {/* Tags */}
          <div className="flex gap-3">

            <span className="
              px-3
              py-1
              rounded-full
              bg-blue-500/10
              text-blue-400
              text-sm
            ">
              {project.language || "Tech"}
            </span>

          </div>

          {/* Stars */}
          <p className="text-gray-500 text-sm">
            ⭐ {project.stargazers_count}
          </p>

        </div>

      </div>

    </motion.div>
  );
}