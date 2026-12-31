"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { motion } from "motion/react";
import { Art, Pic, Rise } from "../ui";
import { gallery } from "@/data/gallery";
import { eras } from "@/data/vision-board";
import { missions, ideas } from "@/data/bucket-list";
type Cat = keyof typeof gallery;
export function Universe() {
  const [cat, setCat] = useState<Cat>("The beautiful side");
  const [open, setOpen] = useState<number | null>(null);
  const [ref, api] = useEmblaCarousel({ align: "start" });
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef(0);
  const items = gallery[cat];
  const move = useCallback((d: number) => setOpen((o) => o === null ? o : (o + d + items.length) % items.length), [items.length]);
  useEffect(() => { const d = dialog.current; if (open !== null && !d?.open) d?.showModal(); if (open === null) d?.close(); }, [open]);
  return <section id="versions" className="scene">
    <h2 className="title">The many versions of you.</h2>
    <div className="mb-8 flex flex-wrap gap-3">{(Object.keys(gallery) as Cat[]).map((c) => <button key={c} aria-pressed={c === cat} onClick={() => { setCat(c); api?.scrollTo(0); }} className={`btn ${c === cat ? "bg-pink !text-ink" : ""}`}>{c}</button>)}</div>
    <div ref={ref} className="overflow-hidden"><div className="flex touch-pan-y">
      {items.map((g, i) => <figure key={g.src} className={`min-w-0 shrink-0 basis-4/5 pr-4 sm:basis-1/2 lg:basis-1/5 ${i % 2 ? "lg:pt-12" : ""}`}>
        <button className="group block w-full text-left" onClick={() => setOpen(i)} aria-label={`Open ${g.title}`}><Art src={g.src} alt={g.title} /></button>
        <figcaption className="pt-3"><strong className="block font-serif text-2xl font-light">{g.title}</strong><span className="text-sm text-mute">{g.caption}</span></figcaption>
      </figure>)}
    </div></div>
    <div className="mt-6 flex gap-3 lg:hidden"><button className="btn" aria-label="Previous slide" onClick={() => api?.scrollPrev()}><ChevronLeft /></button><button className="btn" aria-label="Next slide" onClick={() => api?.scrollNext()}><ChevronRight /></button></div>
    <dialog ref={dialog} onClose={() => setOpen(null)} onKeyDown={(e) => { if (e.key === "ArrowLeft") move(-1); if (e.key === "ArrowRight") move(1); }} onTouchStart={(e) => { touch.current = e.touches[0].clientX; }} onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 50) move(d > 0 ? -1 : 1); }} className="h-dvh max-h-none w-screen max-w-none bg-ink p-4 text-cream">
      {open !== null && <div className="mx-auto flex h-full max-w-sm flex-col justify-center">
        <button autoFocus onClick={() => setOpen(null)} aria-label="Close" className="self-end p-3"><X /></button>
        <motion.div key={items[open].src} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mx-auto w-full max-w-[52dvh]"><Art src={items[open].src} alt={items[open].title} /></motion.div>
        <p className="py-3 text-center">{items[open].caption}</p>
        <div className="flex justify-center gap-4"><button className="btn" aria-label="Previous image" onClick={() => move(-1)}><ChevronLeft /></button><button className="btn" aria-label="Next image" onClick={() => move(1)}><ChevronRight /></button></div>
      </div>}
    </dialog>
  </section>;
}
const tiles = ["md:col-span-7", "md:col-span-5", "md:col-span-4", "md:col-span-8", "md:col-span-12"];
export function Vision() {
  const [on, setOn] = useState<number[]>([]);
  return <section id="possibilities" className="scene">
    <h2 className="title">A year full of possibilities.</h2>
    <div className="grid gap-5 md:grid-cols-12">{eras.map(([name, text], i) => <button key={name} aria-expanded={on.includes(i)} onClick={() => setOn((o) => o.includes(i) ? o.filter((n) => n !== i) : [...o, i])} className={`flex flex-col items-center justify-end py-6 text-center ${tiles[i]}`}>
      <Pic src={`/images/vision-board/${["marketing", "achievement", "happiness", "adventure", "becoming"][i]}.jpg`} className="mb-5 h-auto max-h-96 w-auto max-w-full" />
      <span className="font-serif text-4xl">{name}</span>
      <span className="mt-3 text-sm leading-relaxed">{on.includes(i) ? text : "Tap to open"}</span>
    </button>)}</div>
    <Rise><p className="mt-20 text-center font-serif text-3xl italic text-soft">I hope you surprise yourself with everything you&rsquo;re capable of.</p></Rise>
  </section>;
}
export function Bucket() {
  const [flip, setFlip] = useState<number | null>(null);
  return <section id="list" className="scene">
    <h2 className="title">Things we should probably do...</h2>
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{missions.map(([front, back], i) => <button key={front} onClick={() => setFlip(flip === i ? null : i)} aria-pressed={flip === i} className={`h-72 [perspective:900px] ${i % 2 ? "rotate-1" : "-rotate-1"}`}>
      <motion.span className="relative block h-full [transform-style:preserve-3d]" animate={{ rotateY: flip === i ? 180 : 0 }} transition={{ duration: 0.7 }}>
        {[front, back].map((t, side) => <span key={t} aria-hidden={(flip === i) !== (side === 1)} className={`absolute inset-0 flex flex-col justify-between p-6 text-left text-[#2b1d23] [backface-visibility:hidden] ${side ? "bg-soft [transform:rotateY(180deg)]" : "bg-champagne"}`}>
          <span className="text-sm">Mission 00{i + 1}</span><span className="font-serif text-2xl">{t}</span><span className="text-xs">{side ? "Tap to flip back" : "Tap to reveal"}</span>
        </span>)}
      </motion.span>
    </button>)}</div>
    <div className="mt-16 columns-1 gap-10 sm:columns-2 lg:columns-3">{Object.entries(ideas).map(([group, list]) => <div key={group} className="mb-10 break-inside-avoid border-t border-dashed border-rose pt-4">
      <h3 className="mb-3 font-serif text-3xl italic text-pink">{group}</h3><ul className="space-y-2 text-mute">{list.map((x) => <li key={x}>{x}</li>)}</ul></div>)}</div>
    <p className="mt-8 text-center text-soft">No pressure. Just a few ideas that could make a pretty good year.</p>
  </section>;
}
