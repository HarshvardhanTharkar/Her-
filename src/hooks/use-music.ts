import { useRef, useState } from "react";
export function useMusic(src: string) {
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [missing, setMissing] = useState(false);
  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (playing) a.pause();
    else { if (!a.getAttribute("src")) a.src = src; a.play().catch(() => setMissing(true)); }
  };
  return { audio, playing, setPlaying, missing, setMissing, toggle };
}
