@AGENTS.md

# dianango.com — design rules (Editorial Serif design system)

Diana's UX portfolio. Positioning: UX researcher, clean and calm — an elegant editorial look, with one playful moment (the boxing game, now an easter egg lower on the homepage). Every visual change follows these rules.

## Source of truth
- Tokens: `styles/tokens.css`. Components: `styles/components.css`. Game: `styles/hero-fight.css` + `components/HeroFight.tsx` + `components/heroFightEngine.js`.
- Never hard-code a hex value, font, shadow or spacing in a component. Use the CSS variables. If something is missing, add a token to `tokens.css` first.

## Color — warm paper, ink text, one oxblood accent
- `--paper` / `--sand` (#f4efe4): page background everywhere (both names resolve to the same value; `--sand` is a legacy alias).
- `--cream` (#fbf8f2): cards, nav, panels, inputs — near-white warm.
- `--accent` (#7c2d33, oxblood): the only UI accent — primary buttons, links, tags, focus rings, active nav. `--navy` is a legacy alias that now resolves to `--accent`; prefer `--accent` in new code.
- Text: `--ink` (#231f1d) for headings/body, `--ink-muted` (#5f564c) for captions/metadata. Nothing lighter for text.
- `--line` (#e5ddcc): hairline borders on cards, nav, panels, frames. `--taupe` is decorative dividers on paper only — never text, never a control border.
- The game keeps its own arcade colors (blue/red boxers, dark arena). Do not restyle the game's internals.

## Type
- Fraunces serif (`--font-display` / `--font-serif`): hero headline, page titles, section headings, card titles. Never below 24px, never for paragraphs.
- Inter sans (`--font-sans`; `--font-mono` is a legacy alias for the same family): everything else — body, labels, buttons, nav, captions.
- Press Start 2P (`--font-arcade`): inside the game only.
- Use the type classes in `tokens.css` (`display-xl`, `display-lg`, `heading`, `subheading`, `body-lg`, `body`, `body-sm`, `label`).
- Body copy ~68 characters per line max.

## Shape & motion
- Softly squared corners: `--radius-sm` (3px) for tags/inputs, `--radius-md` (8px) for cards, thumbnails, frames and the game frame. Never round past 8px.
- Soft, low, diffuse shadows only (`--shadow-card`, `--shadow-card-hover`, `--shadow-button`). No hard offset shadows, no gradients.
- Borders: hairline `--line` (1px) on cards, nav, panels, frames. The accent (`--accent`) borders secondary buttons, tags and emphasis rules.
- Transitions use smooth `ease` timing (lifts of 1–4px on hover). Respect `prefers-reduced-motion` everywhere.

## Components & usage
- One `.ds-btn--primary` per view. Secondary actions use `.ds-btn--secondary`; low emphasis uses `.ds-btn--text`.
- Tags: outline for methods/skills, `--solid` for one highlight max, `--quiet` for metadata. Max 4 per card. Not clickable.
- Case-study cards: whole card is one link; thumbnail → eyebrow → title → one-sentence summary → tags.
- Project thumbnails: use `<ProjectThumb initial="P" />` until real screenshots exist; vary `variant` (0–2) so neighbors differ.
- Nav: name in Fraunces serif (accent/oxblood) + up to 5 uppercase sans links on a hairline bottom rule; current page gets `aria-current="page"`.
- There is no Resume page: the nav's "Resume" item downloads `public/resume/Diana_Ngo_Resume.pdf` directly (Diana's call, Oct 2026).

## Homepage decisions
- Editorial Serif redesign (Diana's call, Dec 2026): Fraunces serif + Inter sans, warm paper, oxblood accent.
- Hero is a calm single-column editorial statement: eyebrow + **"Hi, I'm Diana."** (`display-xl`, serif) + one-line lead + two CTAs. No game in the hero.
- Hero headline is **"Hi, I'm Diana."**, not "DIANA NGO". The "Open to full-time" availability status is **removed**.
- The boxing game moved **lower on the homepage** as an easter egg: the "Off the clock · Care to spar?" section (`.game-egg`), `<HeroFight />` with "Click to punch".
- The skills ticker stays **removed** from the homepage. The `.ds-ticker` styles remain in `components.css` unused.

## Accessibility (non-negotiable)
- Text contrast ≥ 4.5:1 (all token pairings above pass).
- Visible focus: 3px accent (oxblood) outline, 3px offset.
- The game canvas stays keyboard-playable (arrows + space) and keeps its aria-label.
- Test at 375px, 768px and 1280px widths.

## Case studies
- New case studies use `components/CaseStudyTemplate.tsx`: each project file is a `CaseStudyContent` object (see `components/case-studies/StravaCaseStudy.tsx`, the pilot). Sections: hero with outcome + final design (2+ phone screens are animated beside the title via `components/PhoneStack.tsx`) → overview → context → 3–4 key decisions → final design → (optional) reflection. Impact numbers live in the hero (`stats`), not a separate section. No "Next project" link (Diana's call).
- Keep each case study to a 3–5 minute read; image width/height must be the real pixel size so diagrams aren't cropped.
