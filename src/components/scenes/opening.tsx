"use client";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Lily, Pic, Rise } from "../ui";
import { intro, flirts, letter } from "@/data/messages";
export function Entrance() {
  const [step, setStep] = useState(0);
  const done = step >= intro.length;
  useEffect(() => {
    if (done) return;
    const t = setTimeout(() => setStep((s) => s + 1), 3200);
    return () => clearTimeout(t);
  }, [step, done]);
  return <section id="entrance" className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-ink bg-cover bg-center px-6 text-center" style={{ backgroundImage: "linear-gradient(#08070966,#080709), url(/images/backgrounds/entrance.jpg), radial-gradient(ellipse at top,#2a1822,#080709 65%)" }}>
    <AnimatePresence mode="wait">
      <motion.div key={step} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.8 }}>
        {done ? <>
          <Pic src="/images/lilies/hero.png" className="mx-auto mb-4 h-auto w-52 md:w-72" fallback={<Lily className="mx-auto mb-4 w-52 md:w-72" />} />
          <h1 className="font-serif text-8xl font-light md:text-[11rem] leading-none">HER.<span className="block text-4xl text-champagne md:text-6xl">2027</span></h1>
          <p className="mt-8 font-serif text-2xl italic text-soft">“A little world, created just for you.”</p>
          <a href="#observations" className="mt-12 inline-block p-3 text-sm text-mute">Scroll to discover</a>
        </> : <p className="max-w-2xl font-serif text-3xl italic md:text-5xl">{intro[step]}</p>}
      </motion.div>
    </AnimatePresence>
    {!done && <button onClick={() => setStep(intro.length)} className="absolute bottom-6 p-3 text-sm text-mute">Skip intro</button>}
  </section>;
}
const looks = ["font-serif text-4xl md:text-6xl max-w-3xl", "ml-auto text-right text-2xl md:text-4xl max-w-xl text-mute", "font-serif italic text-5xl md:text-7xl text-pink max-w-4xl", "mx-auto text-center font-serif text-3xl md:text-5xl text-champagne max-w-3xl border-y border-champagne/30 py-10", "ml-auto font-serif italic text-4xl md:text-6xl max-w-2xl -rotate-2"];
export function Flirt() {
  return <section id="observations" className="scene">
    <h2 className="title">A few observations...</h2>
    {flirts.map((line, i) => <Rise key={line} className="py-14"><p className={looks[i]}>{line}</p>
      {i === 2 && <p className="mt-6 inline-block rotate-2 bg-soft px-4 py-2 text-sm text-ink">Breaking news: the website is trying very hard to act normal.</p>}
    </Rise>)}
    <Rise><p className="mt-16 text-center text-lg text-soft">Okay, enough teasing. There&rsquo;s actually something I wanted to say.</p></Rise>
  </section>;
}
export function Letter() {
  return <section id="note" className="scene">
    <h2 className="title text-center">A little note for you.</h2>
    <article className="relative mx-auto max-w-2xl -rotate-1 bg-[#efe3d6] bg-cover px-7 py-14 text-[#2b1d23] shadow-2xl md:px-16" style={{ backgroundImage: "url(/images/decorations/paper.jpg)" }}>
      <Lily className="absolute -right-4 -top-8 w-28 [&_path]:stroke-rose" />
      {letter.map((p) => <Rise key={p}><p className="mb-5 font-serif text-2xl italic leading-relaxed">{p}</p></Rise>)}
      <p className="mt-10 text-right text-sm">Someone who wanted to make your New Year a little different.</p>
    </article>
  </section>;
}
