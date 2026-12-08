// Editorial Serif fonts via next/font (self-hosted at build time, no layout shift).
// In app/layout.tsx:
//   import { fontVariables } from '@/styles/fonts';
//   <html lang="en" className={fontVariables}>
import { Fraunces, Inter, Press_Start_2P } from 'next/font/google';

// Display serif: Fraunces (variable weight) — hero, titles, headings, card titles.
export const fraunces = Fraunces({ subsets: ['latin'], variable: '--font-fraunces', display: 'swap' });
// Body sans: Inter (variable weight) — body, labels, buttons, nav, captions.
export const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
// Only used inside the hero game's HUD (the easter-egg boxing game keeps its arcade type).
export const arcade = Press_Start_2P({ weight: '400', subsets: ['latin'], variable: '--font-arcade', display: 'swap' });

export const fontVariables = `${fraunces.variable} ${inter.variable} ${arcade.variable}`;
