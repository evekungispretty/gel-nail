"use client";

import { motion } from "framer-motion";
import BentoCard from "@/components/BentoCard";
import { nailDesigns } from "@/data/nails";
import Link from "next/link";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.97 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] } },
};

export default function HomePage() {
  return (
    <main className="min-h-screen pt-24 pb-16 px-4 md:px-8">
      {/* Hero text */}
      <motion.div
        className="text-center mb-12"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <h1 className="font-display text-[clamp(3rem,10vw,9rem)] tracking-[0.06em] leading-none uppercase">
          <span className="shimmer-text">Gel Nail Art</span>
        </h1>
        <p className="text-white/50 text-sm mt-3 font-body tracking-widest uppercase">
          By Eve Kung — A girl who believes good nails make your days
        </p>
      </motion.div>

      {/* Bento Grid */}
      <motion.div
        className="
          grid
          grid-cols-2 sm:grid-cols-4
          grid-rows-[repeat(4,180px)] sm:grid-rows-[repeat(3,200px)]
          gap-3 md:gap-4
          max-w-5xl mx-auto
        "
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {nailDesigns.map((design, i) => (
          <motion.div key={design.id} variants={cardVariants} className="contents">
            <BentoCard design={design} priority={i < 3} />
          </motion.div>
        ))}
      </motion.div>

      {/* CTA row */}
      <motion.div
        className="flex justify-center gap-4 mt-12"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.6 }}
      >
        <Link
          href="/gallery"
          className="glass rounded-full px-6 py-3 text-sm font-body tracking-widest uppercase text-white/80 hover:text-white transition-colors duration-200"
        >
          Full Gallery
        </Link>
        <Link
          href="/book"
          className="rounded-full px-6 py-3 text-sm font-body tracking-widest uppercase text-[#05050a] font-semibold transition-all duration-200 hover:opacity-90"
          style={{
            background: "linear-gradient(135deg, #c084fc, #f0abfc, #67e8f9)",
          }}
        >
          Book a Set
        </Link>
      </motion.div>
    </main>
  );
}
