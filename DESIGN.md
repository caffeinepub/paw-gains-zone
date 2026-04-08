# Design Brief

## Overview
Cute, playful fitness companion for Aru. Light pastel cream background with baby pink primary and light violet secondary. Cat-themed decorations, playful language, soft shadows, abundant negative space. A cheerleader app designed by a cat lover.

## Visual Direction
**Tone**: Supportive, playful, encouraging. "You've got this!" energy. **Color Philosophy**: Pastel pink and violet on creamy backgrounds create soft, uplifting surfaces. No dark mode — light throughout. **Mood**: Kawaii, cute, personal cheerleader. Every interaction feels like a friend celebrating with you.

## Color Palette

| Token | Light OKLCH | Usage |
|-------|-----------|-------|
| **Background** | 0.98 0.02 280 (cream off-white) | Page base, breathing space |
| **Card** | 0.96 0.05 340 (soft rose-tinted) | Content cards, sections |
| **Primary** | 0.72 0.16 340 (baby pink) | Buttons, CTAs, highlights |
| **Secondary** | 0.80 0.12 280 (light violet) | Accents, secondary UI, badges |
| **Foreground** | 0.25 0.02 280 (soft charcoal) | Body text, readable, warm |
| **Border** | 0.90 0.06 320 (very soft lavender) | Card edges, input borders |

## Typography

| Layer | Font | Use | Weight/Scale |
|-------|------|-----|--------------|
| **Display** | General Sans | Headers, section titles, playful emphasis | 700, 2.25rem–3rem |
| **Body** | Inter | Content, descriptions, UI text | 400, 1rem–1.125rem |
| **Mono** | Geist Mono | Data, reference, technical info | 400, 0.875rem |

## Structural Zones

| Zone | Background | Edge | Pattern |
|------|-----------|------|---------|
| **Header** | Soft rose-tinted card | Soft border-b, lavender | Logo, nav, clear hierarchy |
| **Hero** | Cream background | No border | Headline, cute intro, main CTA |
| **Content Grid** | Cream background | Card zones, 16px+ rounded corners | Exercise cards, tracking sections, breathing space |
| **Section Divider** | Subtle muted layer | Soft invisible border | Generous padding, visual breathing room |
| **Footer** | Soft rose card | Soft border-t, lavender | Warm closing, links |

## Component Patterns
- **Buttons**: Gradient pink-to-violet, soft rounded 2xl (24px), shadow-soft, hover lifts 2px with enhanced shadow
- **Cards**: Soft rose background, rounded 2xl (24px), shadow-subtle, 24px padding, cute utility class `.card-cute`
- **Text**: Warm charcoal on cream, 1.125rem line-height for breathing room
- **Accents**: Baby pink for primary actions, light violet for secondary callouts
- **Cat memes**: Animated GIF decorations from Giphy, placed beside exercise descriptions and progress celebrations

## Motion & Interaction
- **Transitions**: smooth 0.3s ease, lift-on-hover, gentle fade-in
- **Hover**: Cards lift 2px, shadows brighten, text may soften slightly
- **Focus**: Rings use baby pink, always visible, never harsh
- **Animation**: Playful, never jarring. Cute scale-ups, fade-ins, soft bounces for celebrations

## Signature Detail
Extremely soft shadows (8–12px blur, 6–10% opacity) create depth without weight. Rounded 24px corners everywhere. Pastel pink + violet on cream feels genuinely cute. Cat meme GIFs sprinkled throughout as visual rewards and exercise guides.

## Constraints
- Light mode only — no dark mode
- Mobile-first responsive (sm, md, lg breakpoints)
- AA+ contrast on all text (0.25 L on 0.98 L background = excellent readability)
- All colors OKLCH values, never hex or arbitrary colors
- Rounded corners minimum 16px, preferably 24px


