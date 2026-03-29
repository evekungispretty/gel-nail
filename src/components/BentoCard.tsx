"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import MeshGradient from "./MeshGradient";
import { type NailDesign } from "@/data/nails";

interface BentoCardProps {
  design: NailDesign;
  priority?: boolean;
}

const sizeClasses: Record<NailDesign["size"], string> = {
  "1x1": "col-span-1 row-span-1",
  "1x2": "col-span-1 row-span-2",
  "2x1": "col-span-2 row-span-1",
  "2x2": "col-span-2 row-span-2",
};

export default function BentoCard({ design, priority = false }: BentoCardProps) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      className={clsx(
        "relative rounded-2xl overflow-hidden cursor-pointer group",
        sizeClasses[design.size],
        "min-h-[180px]"
      )}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      whileHover={{ scale: 1.015 }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
    >
      {/* Mesh gradient background — always visible */}
      <div className="absolute inset-0 bg-[#0d0d18]">
        <MeshGradient colors={design.colors} />
      </div>

      {/* Photo layer — iris-wipe in on hover */}
      <AnimatePresence>
        {hovered && !imgError && (
          <motion.div
            className="absolute inset-0"
            initial={{ clipPath: "circle(0% at 50% 50%)", opacity: 0 }}
            animate={{ clipPath: "circle(75% at 50% 50%)", opacity: 1 }}
            exit={{ clipPath: "circle(0% at 50% 50%)", opacity: 0 }}
            transition={{ duration: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <Image
              src={design.imagePath}
              alt={design.title}
              fill
              className="object-cover"
              priority={priority}
              onError={() => setImgError(true)}
            />
            {/* Dark scrim over photo so text stays readable */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Label — slides up on hover */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 p-4 z-10"
        initial={{ y: 8, opacity: 0 }}
        animate={hovered ? { y: 0, opacity: 1 } : { y: 8, opacity: 0 }}
        transition={{ duration: 0.3, ease: "easeOut", delay: hovered ? 0.1 : 0 }}
      >
        <p className="font-display text-xl tracking-[0.08em] text-white uppercase leading-none">
          {design.title}
        </p>
        <p className="text-white/70 text-xs mt-1 font-body">{design.subtitle}</p>
        <div className="flex flex-wrap gap-1 mt-2">
          {design.tags.map((tag) => (
            <span key={tag} className="tag-pill text-[10px] py-0.5 px-2">
              {tag}
            </span>
          ))}
        </div>
      </motion.div>

      {/* Subtle border shimmer */}
      <div
        className="absolute inset-0 rounded-2xl pointer-events-none"
        style={{
          boxShadow: hovered
            ? `inset 0 0 0 1px rgba(255,255,255,0.2), 0 0 30px ${design.colors[0]}44`
            : "inset 0 0 0 1px rgba(255,255,255,0.05)",
          transition: "box-shadow 0.4s ease",
        }}
      />
    </motion.div>
  );
}
