"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import clsx from "clsx";

const links = [
  { href: "/", label: "Home" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/book", label: "Book" },
];

export default function Nav() {
  const pathname = usePathname();

  return (
    <header className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-full max-w-lg px-4">
      <nav className="glass rounded-full px-6 py-3 flex items-center justify-between gap-6">
        <Link href="/" className="shimmer-text font-display text-lg tracking-widest">
          EVE.NAILS
        </Link>
        <ul className="flex items-center gap-5">
          {links.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={clsx(
                  "text-xs font-medium uppercase tracking-widest transition-colors duration-200",
                  pathname === href
                    ? "text-purple-300"
                    : "text-white/60 hover:text-white/90"
                )}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
