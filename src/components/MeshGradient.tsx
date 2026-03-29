"use client";

import { type NailDesign } from "@/data/nails";

interface MeshGradientProps {
  colors: NailDesign["colors"];
  className?: string;
}

export default function MeshGradient({ colors, className = "" }: MeshGradientProps) {
  const [c1, c2, c3, c4] = colors;

  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`}>
      {/* Layer 1 — large slow blob */}
      <div
        className="mesh-base animate-mesh-shift"
        style={{
          background: `radial-gradient(ellipse 80% 80% at 30% 40%, ${c1}cc, transparent 70%)`,
          width: "140%",
          height: "140%",
        }}
      />
      {/* Layer 2 — medium blob */}
      <div
        className="mesh-base animate-mesh-shift-2"
        style={{
          background: `radial-gradient(ellipse 70% 70% at 70% 60%, ${c2}bb, transparent 65%)`,
          width: "130%",
          height: "130%",
        }}
      />
      {/* Layer 3 — accent blob */}
      <div
        className="mesh-base animate-mesh-shift-3"
        style={{
          background: `radial-gradient(ellipse 60% 60% at 50% 20%, ${c3}99, transparent 60%)`,
          width: "120%",
          height: "120%",
        }}
      />
      {/* Layer 4 — dark base */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 90% 90% at 80% 80%, ${c4}44, transparent 70%)`,
        }}
      />
      {/* Noise overlay for texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />
    </div>
  );
}
