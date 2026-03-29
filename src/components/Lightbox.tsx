"use client";

import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { type NailDesign } from "@/data/nails";
import MeshGradient from "./MeshGradient";

interface LightboxProps {
  designs: NailDesign[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export default function Lightbox({ designs, index, onClose, onNavigate }: LightboxProps) {
  const isOpen = index !== null;
  const design = index !== null ? designs[index] : null;

  const prev = useCallback(() => {
    if (index === null) return;
    onNavigate((index - 1 + designs.length) % designs.length);
  }, [index, designs.length, onNavigate]);

  const next = useCallback(() => {
    if (index === null) return;
    onNavigate((index + 1) % designs.length);
  }, [index, designs.length, onNavigate]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, onClose, prev, next]);

  // Prevent body scroll while open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && design && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Backdrop */}
          <motion.div
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
            onClick={onClose}
          />

          {/* Card */}
          <motion.div
            key={design.id}
            className="relative z-10 flex flex-col items-center w-full max-w-lg px-4"
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Image container */}
            <div className="relative w-full aspect-square rounded-2xl overflow-hidden shadow-2xl">
              {/* Mesh gradient fallback */}
              <div className="absolute inset-0 bg-[#0d0d18]">
                <MeshGradient colors={design.colors} />
              </div>
              <Image
                src={design.imagePath}
                alt={design.title}
                fill
                className="object-cover"
                sizes="(max-width: 640px) 100vw, 512px"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

              {/* Title overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-5">
                <p className="font-display text-2xl tracking-[0.08em] text-white uppercase leading-none">
                  {design.title}
                </p>
                {design.subtitle && (
                  <p className="text-white/70 text-sm mt-1 font-body">{design.subtitle}</p>
                )}
                <div className="flex flex-wrap gap-1 mt-2">
                  {design.tags.map((t) => (
                    <span key={t} className="tag-pill text-[10px] py-0.5 px-2">{t}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Counter */}
            <p className="text-white/40 text-xs font-body tracking-widest uppercase mt-3">
              {(index! + 1)} / {designs.length}
            </p>
          </motion.div>

          {/* Prev arrow */}
          <button
            onClick={prev}
            aria-label="Previous"
            className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 glass rounded-full w-11 h-11 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all duration-200"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="13 4 7 10 13 16" />
            </svg>
          </button>

          {/* Next arrow */}
          <button
            onClick={next}
            aria-label="Next"
            className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 glass rounded-full w-11 h-11 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all duration-200"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="7 4 13 10 7 16" />
            </svg>
          </button>

          {/* Close button */}
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute top-4 right-4 z-20 glass rounded-full w-10 h-10 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all duration-200"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="2" y1="2" x2="14" y2="14" />
              <line x1="14" y1="2" x2="2" y2="14" />
            </svg>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
