"use client";

import { motion } from "framer-motion";

export default function AboutPage() {
  return (
    <main className="min-h-screen pt-28 pb-16 px-4 md:px-8 flex items-start">
      <div className="max-w-5xl mx-auto w-full grid md:grid-cols-2 gap-12 items-start">
        {/* Left — photo placeholder */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative aspect-[3/4] rounded-2xl overflow-hidden"
        >
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 80% 80% at 30% 40%, #c084fc66, transparent 70%), radial-gradient(ellipse 70% 70% at 70% 60%, #67e8f944, transparent 65%)",
            }}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="text-white/20 text-xs font-body tracking-widest uppercase">
              Photo placeholder
            </p>
          </div>
        </motion.div>

        {/* Right — bio */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94], delay: 0.1 }}
          className="pt-4"
        >
          <h1 className="font-display text-[clamp(2.5rem,7vw,5rem)] tracking-widest uppercase shimmer-text leading-none mb-6">
            Hey, I'm Eve
          </h1>
          <div className="space-y-4 text-white/70 font-body text-sm leading-relaxed">
            <p>
              I'm a product designer and self-taught gel nail artist.
              By day I design digital experiences. By night (and weekends) I'm at the nail lamp.
            </p>
            <p>
              My nail aesthetic lives somewhere between Y2K maximalism, Korean nail art, and
              digital surrealism — lots of glitter, chrome effects, abstract shapes, and
              big gem embellishments.
            </p>
            <p>
              Every set I do is one-of-a-kind. I don't believe in boring nails.
            </p>
          </div>

          {/* Stat pills */}
          <div className="flex flex-wrap gap-3 mt-8">
            {[
              ["7+", "Sets documented"],
              ["TBD", "Location"],
              ["Gel only", "Medium"],
            ].map(([val, label]) => (
              <div key={label} className="glass rounded-xl px-4 py-3 text-center">
                <p className="font-display text-xl tracking-widest shimmer-text">{val}</p>
                <p className="text-white/40 text-xs font-body mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  );
}
