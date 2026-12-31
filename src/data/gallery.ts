import { assets } from "./assets";
const item = ([file, title, caption]: string[]) => ({ src: assets.gallery(file), title, caption });
export const gallery = {
  "The beautiful side": [
    ["lily", "The Lily Edition", "A dream in full bloom."],
    ["main", "The Main Character", "Warning: excessive main-character energy detected."],
    ["dreamer", "The Dreamer", "Somewhere between a daydream and a plan."],
    ["icon", "The Future Icon", "Currently unavailable. Busy becoming iconic."],
    ["bloom", "In Full Bloom", "Proof that some things just suit flowers."]].map(item),
  "The chaotic side": [
    ["ceo", "CEO in the Making", "Officially appointed as the CEO of making ordinary days interesting."],
    ["overthinker", "Professional Overthinker", "Now showing: one small thought, the extended cut."],
    ["drama", "The Drama Department", "Tonight’s episode: absolutely everything."],
    ["celebrity", "2027’s Biggest Celebrity", "No autographs before snacks."],
    ["bonus", "The Bonus Episode", "Too good to leave out."]].map(item),
};
