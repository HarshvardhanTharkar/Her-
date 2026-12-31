import type { Config } from "tailwindcss";
export default { content:["./src/**/*.{ts,tsx}"], theme:{extend:{colors:{ink:"#080709",plum:"#100C10",pink:"#E9A9BD",soft:"#F4C9D7",rose:"#B87F98",champagne:"#E8D5B9",cream:"#F7F0EF",mute:"#B9AAB1"},fontFamily:{serif:["'Cormorant Garamond'","Georgia","serif"],sans:["'DM Sans'","system-ui","sans-serif"]}}}, plugins:[] } satisfies Config;
