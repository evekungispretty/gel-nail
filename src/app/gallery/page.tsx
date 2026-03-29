"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { nailDesigns, allTags } from "@/data/nails";
import MeshGradient from "@/components/MeshGradient";
import Lightbox from "@/components/Lightbox";
import clsx from "clsx";

export default function GalleryPage() {
  const [activeTag, setActiveTag] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeTag === "All"
      ? nailDesigns
      : nailDesigns.filter((d) => d.tags.includes(activeTag));

  // Map filtered index → global index for lightbox navigation across full list
  const openLightbox = (filteredIdx: number) => setLightboxIndex(filteredIdx);

  return (
    <>
    <main className="min-h-screen pt-28 pb-16 px-4 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl mx-auto"
      >
        <h1 className="font-display text-[clamp(2.5rem,8vw,6rem)] tracking-widest uppercase shimmer-text mb-2">
          Gallery
        </h1>
        <p className="text-white/40 text-sm font-body uppercase tracking-widest mb-8">
          {filtered.length} design{filtered.length !== 1 ? "s" : ""}
        </p>

        {/* Filter tags */}
        <div className="flex flex-wrap gap-2 mb-10">
          {allTags.map((tag) => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={clsx("tag-pill", activeTag === tag && "active")}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((design, idx) => (
              <motion.div
                key={design.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.35, ease: "easeOut" }}
                className="relative aspect-square rounded-xl overflow-hidden group cursor-pointer"
                onClick={() => openLightbox(idx)}
              >
                <div className="absolute inset-0 bg-[#0d0d18]">
                  <MeshGradient colors={design.colors} />
                </div>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
                  <Image
                    src={design.imagePath}
                    alt={design.title}
                    fill
                    className="object-cover"
                    onError={() => {}}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
                  <p className="font-display text-sm tracking-[0.06em] uppercase text-white">
                    {design.title}
                  </p>
                  <div className="flex flex-wrap gap-1 mt-1">
                    {design.tags.map((t) => (
                      <span key={t} className="text-[9px] text-white/60 uppercase tracking-wider">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </main>

    <Lightbox
      designs={filtered}
      index={lightboxIndex}
      onClose={() => setLightboxIndex(null)}
      onNavigate={setLightboxIndex}
    />
    </>
  );
}
