"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function BookPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", note: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <main className="min-h-screen pt-28 pb-16 px-4 md:px-8 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="w-full max-w-lg"
      >
        {/* Glow card */}
        <div className="relative rounded-3xl overflow-hidden">
          {/* Mesh bg */}
          <div className="absolute inset-0 bg-[#0d0d18]">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 80% 80% at 20% 30%, #c084fc33, transparent 60%), radial-gradient(ellipse 70% 70% at 80% 70%, #67e8f922, transparent 60%), radial-gradient(ellipse 60% 60% at 50% 10%, #f0abfc22, transparent 60%)",
              }}
            />
          </div>

          {/* Content */}
          <div className="relative z-10 p-8 md:p-12 glass border-0 rounded-3xl">
            {!submitted ? (
              <>
                <h1 className="font-display text-[clamp(2rem,6vw,4rem)] tracking-widest uppercase shimmer-text leading-none mb-2">
                  Book a Set
                </h1>
                <p className="text-white/50 text-sm font-body mb-8 tracking-wide">
                  Let's make something beautiful. Fill out the form and I'll reach out within 48 hrs.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-white/40 text-xs font-body uppercase tracking-widest block mb-2">
                      Name
                    </label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm font-body placeholder:text-white/20 focus:outline-none focus:border-purple-400/50 transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="text-white/40 text-xs font-body uppercase tracking-widest block mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm font-body placeholder:text-white/20 focus:outline-none focus:border-purple-400/50 transition-colors"
                      placeholder="you@example.com"
                    />
                  </div>
                  <div>
                    <label className="text-white/40 text-xs font-body uppercase tracking-widest block mb-2">
                      Vision / Notes
                    </label>
                    <textarea
                      rows={4}
                      value={form.note}
                      onChange={(e) => setForm({ ...form, note: e.target.value })}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white text-sm font-body placeholder:text-white/20 focus:outline-none focus:border-purple-400/50 transition-colors resize-none"
                      placeholder="Tell me about the vibe you're going for..."
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-xl py-4 font-display text-xl tracking-[0.1em] uppercase text-[#05050a] transition-opacity hover:opacity-90"
                    style={{
                      background: "linear-gradient(135deg, #c084fc, #f0abfc 50%, #67e8f9)",
                    }}
                  >
                    Send Request
                  </button>
                </form>
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="text-center py-8"
              >
                <p className="font-display text-[clamp(2rem,8vw,4rem)] shimmer-text tracking-widest uppercase leading-none mb-4">
                  You're on the list ✦
                </p>
                <p className="text-white/50 text-sm font-body">
                  I'll be in touch within 48 hours. Get ready for something dreamy.
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </motion.div>
    </main>
  );
}
