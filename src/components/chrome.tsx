"use client";
import { motion, useScroll } from "motion/react";
import { Music, Pause } from "lucide-react";
import { useMusic } from "@/hooks/use-music";
import { assets } from "@/data/assets";
const ids = ["entrance","observations","note","versions","possibilities","list","details","end"];
export function Chrome() {
  const { scrollYProgress } = useScroll();
  const { audio, playing, setPlaying, missing, setMissing, toggle } = useMusic(assets.music);
  return <>
    <motion.div aria-hidden style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-40 h-px origin-left bg-pink" />
    <nav aria-label="Chapters" className="fixed right-0 top-1/2 z-40 hidden -translate-y-1/2 md:block">
      {ids.map((id, i) => <a key={id} href={`#${id}`} aria-label={`Chapter ${i + 1}`} className="block p-2"><span className="block h-1.5 w-1.5 rounded-full bg-rose" /></a>)}
    </nav>
    {[8, 27, 49, 71, 90].map((x, i) => <i key={x} aria-hidden className="petal" style={{ left: `${x}%`, animationDuration: `${16 + i * 3}s`, animationDelay: `${i * 2.5}s` }} />)}
    <audio ref={audio} loop preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onError={() => setMissing(true)} />
    <button onClick={toggle} disabled={missing} aria-label={playing ? "Pause music" : "Play music"} title={missing ? "Music file not added yet" : "Music"} className="fixed bottom-4 right-4 z-40 rounded-full border border-pink/40 bg-ink p-3 text-soft disabled:opacity-30">
      {playing ? <Pause size={18} /> : <Music size={18} />}
    </button>
  </>;
}
