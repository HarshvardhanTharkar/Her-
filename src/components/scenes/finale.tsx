"use client";
import { useState } from "react";
import { motion } from "motion/react";
import { Flower2, FileText, Tv } from "lucide-react";
import { Lily, Pic, Rise } from "../ui";
import { finalLetter } from "@/data/messages";
function Ganpati() {
  return <svg aria-hidden viewBox="0 0 100 100" className="h-16 w-16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
    <path d="M32 28Q50 2 68 28ZM50 10V3M32 34C4 24 6 70 34 60M68 34C96 24 94 70 66 60M34 30Q30 62 45 66Q44 90 62 86Q72 81 63 75M66 30Q68 48 58 60M41 43h3M57 43h3M46 33l4 8 4-8" />
  </svg>;
}
const objects = [
  { name: "Pink lily", icon: <Lily className="h-16 w-16" />, text: "Some flowers are beautiful. Some flowers have an entire personality." },
  { name: "Marketing brief", icon: <FileText size={56} />, text: "2027 campaign objective: Become ridiculously successful." },
  { name: "Ganpati blessings", icon: <Pic src="/images/decorations/ganpati.png" className="h-24 w-24 object-contain" fallback={<Ganpati />} />, text: "May this year bring you wisdom, happiness, strength and beautiful new beginnings. Ganpati Bappa Morya." },
  { name: "Comedy corner", icon: <Tv size={56} />, text: "Cue the studio audience: someone said “one quick thing” and returned three hours later with snacks and a whole new storyline." }];
export function Details() {
  const [found, setFound] = useState<number[]>([]);
  const [last, setLast] = useState<number | null>(null);
  return <section id="details" className="scene text-center">
    <h2 className="title">Some little things you might recognise.</h2>
    <div className="grid grid-cols-2 gap-8 md:grid-cols-4">{objects.map((o, i) => <motion.button key={o.name} whileTap={{ rotate: 12, scale: 1.15 }} onClick={() => { setLast(i); setFound((f) => f.includes(i) ? f : [...f, i]); }} aria-label={o.name} className={`flex min-h-36 flex-col items-center justify-center gap-3 text-champagne ${i % 2 ? "translate-y-8" : ""}`}>
      {o.icon}<span className="text-sm text-mute">{o.name}</span></motion.button>)}</div>
    <p aria-live="polite" className="mx-auto mt-20 min-h-32 max-w-2xl font-serif text-3xl italic">{last === null ? "Tap something. Curiosity is encouraged." : objects[last].text}</p>
    {found.length === 4 && <motion.p initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-pink">All four found. Very thorough of you.</motion.p>}
  </section>;
}
const fade = (i: number) => ({ initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { delay: i * 1.2, duration: 1.4 } });
export function Reveal() {
  const [shown, setShown] = useState(false);
  return <section id="end" className="mt-40 flex min-h-svh flex-col items-center justify-center bg-black px-6 py-32 text-center">
    <Pic src="/images/lilies/finale.png" className="mb-12 h-auto w-40" fallback={<Lily className="mb-12 w-40" />} />
    {!shown ? <>
      {["So... you made it all the way here.", "There was one little detail I kept hidden.", "This wasn't made by a random person on the internet."].map((t, i) => <Rise key={t} delay={i * 1.2}><p className="mb-8 font-serif text-3xl md:text-4xl">{t}</p></Rise>)}
      <Rise delay={3.6}><button className="btn mt-6" onClick={() => { setShown(true); document.getElementById("end")?.scrollIntoView(); }}>Reveal the mystery ✨</button></Rise>
    </> : <div aria-live="polite" className="max-w-2xl">
      <motion.p {...fade(0)} className="font-serif text-4xl italic">It was me.</motion.p>
      <motion.h2 {...fade(1)} className="my-8 font-serif text-6xl font-light text-soft md:text-9xl">Harshvardhan.</motion.h2>
      <motion.p {...fade(2)} className="mb-20 text-lg text-champagne">I wanted to do something different for someone who I think deserves a little extra happiness.</motion.p>
      {finalLetter.map((p) => <Rise key={p}><p className="mb-6 font-serif text-2xl leading-relaxed">{p}</p></Rise>)}
      <p className="mt-8 font-serif text-3xl italic">— Harshvardhan 🌷</p>
      <motion.div initial={{ scale: 0.3, rotate: -60, opacity: 0 }} whileInView={{ scale: 1, rotate: 0, opacity: 1 }} viewport={{ once: true }} transition={{ duration: 3 }}><Lily className="mx-auto my-16 w-56" /></motion.div>
      <button className="btn" onClick={() => location.reload()}>Experience it again</button>
    </div>}
  </section>;
}
