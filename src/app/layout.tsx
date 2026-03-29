import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import { Waves } from "@/components/Waves";

export const metadata: Metadata = {
  title: "Eve Kung — Gel Nail Art",
  description: "Gel nail art portfolio by Eve Kung — dreamy, maximalist, Y2K-inspired designs.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#05050a] text-white min-h-screen antialiased">
        <Waves />
        <Nav />
        <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
      </body>
    </html>
  );
}
