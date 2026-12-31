"use client";
import { MotionConfig } from "motion/react";
import { Chrome } from "@/components/chrome";
import { Entrance, Flirt, Letter } from "@/components/scenes/opening";
import { Universe, Vision, Bucket } from "@/components/scenes/celebrate";
import { Details, Reveal } from "@/components/scenes/finale";
export default function Page() {
  return <MotionConfig reducedMotion="user"><Chrome /><main>
    <Entrance /><Flirt /><Letter /><Universe /><Vision /><Bucket /><Details /><Reveal />
  </main></MotionConfig>;
}
