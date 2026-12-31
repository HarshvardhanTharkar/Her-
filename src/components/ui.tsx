"use client";
import { motion } from "motion/react";
import Image from "next/image";
import { useState } from "react";
export function Rise({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  return <motion.div className={className} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 1, delay }}>{children}</motion.div>;
}
export function Lily({ className = "" }: { className?: string }) {
  return <svg aria-hidden viewBox="-100 -100 200 200" className={className}>
    {[0, 60, 120, 180, 240, 300].map((r) => <path key={r} transform={`rotate(${r})`} d="M0 0C-32-30-24-70 0-94C24-70 32-30 0 0Z" fill="#E9A9BD" fillOpacity=".28" stroke="#F4C9D7" />)}
    {[30, 90, 150, 210, 270, 330].map((r) => <g key={r} transform={`rotate(${r})`} stroke="#E8D5B9"><path d="M0 0Q8-22 0-44" fill="none" /><circle cy="-46" r="2.5" /></g>)}
  </svg>;
}
export function Art({ src, alt }: { src: string; alt: string }) {
  const [bad, setBad] = useState(false);
  return <div className="relative aspect-[3/4] w-full overflow-hidden bg-gradient-to-b from-plum to-rose/30">
    {bad ? <div className="flex h-full flex-col items-center justify-center gap-4 p-4"><Lily className="w-2/3" /><p className="font-serif text-2xl italic">{alt}</p></div>
      : <Image src={src} alt={alt} fill sizes="(min-width:1024px) 25vw, 80vw" className="object-cover transition-transform duration-700 group-hover:scale-105" onError={() => setBad(true)} />}
  </div>;
}
export function Pic({ src, className, fallback = null }: { src: string; className: string; fallback?: React.ReactNode }) {
  const [bad, setBad] = useState(false);
  return bad ? fallback : <Image src={src} alt="" width={800} height={800} unoptimized className={className} onError={() => setBad(true)} />;
}
