# ═══════════════════════════════════════════════════════════════════════════
#  MASTER PROMPT — Agency CTA / Contact Section
#  "Scattered Project Cards" Scroll Animation
#
#  Stack: Next.js 14 · TypeScript · Tailwind CSS · styled-components · GSAP
#  Sits BELOW the WorkHero section. Completely separate component.
# ═══════════════════════════════════════════════════════════════════════════

## WHAT TO BUILD

A full-screen white CTA / contact section that sits directly below the hero.
When the user scrolls into this section, a series of project image cards fly
in from off-screen one-by-one, scatter across the center of the viewport in
a chaotic fanned-out pile with random rotations, then fly back off-screen
together after a short pause. The animation loops on a timer while the
section remains in view.

Reference: mubien.com contact section (bottom of site).

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## SECTION LAYOUT (white bg, black text — OPPOSITE of hero)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Full viewport height (100vh), white (#FAFAF8) background, color: #0a0a0a.

LAYOUT GRID — 3 zones:

┌─────────────────────────────────────────────────────────┐
│  NAVBAR (same as hero, but black text on white)         │
│─────────────────────────────────────────────────────────│
│                                                         │
│  [LEFT ZONE]              [CENTER ZONE]  [RIGHT ZONE]  │
│  Small subtext            CARDS SCATTER   CTA COPY      │
│  (top-left)               (center-ish)   (top-right)   │
│                                                         │
│─────────────────────────────────────────────────────────│
│  FOOTER BAR: HELLO @AGENCY.COM  →          IG · BE · IN │
└─────────────────────────────────────────────────────────┘

### TOP RIGHT — CTA Copy
Position: absolute, top: 40px, right: 48px
```
START
YOUR PROJECT
[ NOW ]
```
- "START" and "YOUR PROJECT" — Bebas Neue, ~100px, black, line-height 0.88
- "NOW" inside a thick-bordered pill/capsule button:
  - Border: 3px solid #0a0a0a, border-radius: 999px
  - Padding: 14px 48px
  - Font: Bebas Neue, ~90px
  - NO background fill — outline only
  - On hover: background fills to #0a0a0a, color inverts to white
  - Hover transition: background 0.3s ease

### TOP LEFT — Subtext
Position: absolute, left: 48px, top: 50% (vertically centered in upper half)
```
Like what you see?
Contact us for enquiries
or just to say hola!
```
Font: DM Sans, 13px, font-weight 300, line-height 1.7, color: rgba(0,0,0,0.55)

### BOTTOM — Mega Email CTA
Position: absolute, bottom: 0, left: 0, right: 0
A full-width footer bar, height ~120px, display flex, align-items: center
Left side: "HELLO @YOURAGENCY.COM" — Bebas Neue, clamp(52px, 6vw, 88px)
Right side of text: a "→" arrow that animates on hover
Right side of bar: social links — "IG · BE · IN" — DM Sans, 11px

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## THE SCATTERED CARDS ANIMATION — Deep Specification
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is the CENTREPIECE animation. Get every detail right.

### Card Data (6 cards minimum — use your real project images)
Each card has:
- `src`: image path
- `width`, `height`: card dimensions in px (vary between cards: ~280–460px wide)
- `finalX`: resting X position relative to section center (varies per card)
- `finalY`: resting Y position relative to section center (varies per card)
- `finalRotation`: resting rotation in degrees (range: -22deg to +18deg, each unique)
- `entryFrom`: which direction the card flies in from — 'left' | 'right' | 'bottom'
- `delay`: GSAP stagger delay in seconds (0, 0.12, 0.24, 0.36, 0.48, 0.60)
- `zIndex`: stacking order (first card = lowest, last card = highest)

Example card config array:
```ts
const cards = [
  { src: '/projects/nexus.jpg',    w: 340, h: 220, fx:  -60, fy: -40, rot: -18, from: 'right',  delay: 0,    z: 1 },
  { src: '/projects/velocity.jpg', w: 290, h: 190, fx:  -20, fy:  30, rot:  12, from: 'left',   delay: 0.12, z: 2 },
  { src: '/projects/aurora.jpg',   w: 380, h: 240, fx:   40, fy: -20, rot:  -8, from: 'bottom', delay: 0.24, z: 3 },
  { src: '/projects/solaris.jpg',  w: 310, h: 210, fx: -100, fy:  60, rot:  20, from: 'left',   delay: 0.36, z: 4 },
  { src: '/projects/nova.jpg',     w: 260, h: 180, fx:   80, fy:  50, rot: -14, from: 'right',  delay: 0.48, z: 5 },
  { src: '/projects/flux.jpg',     w: 420, h: 260, fx:   20, fy: -10, rot:   6, from: 'right',  delay: 0.60, z: 6 },
]
```

### Trigger: GSAP ScrollTrigger
Use `ScrollTrigger.create()` on the section ref.
- `trigger`: the section element
- `start`: 'top 80%'  (fires when section top crosses 80% from viewport top)
- `onEnter`: run `flyCardsIn()`
- `onLeave`: run `flyCardsOut()`
- `onEnterBack`: run `flyCardsIn()`
- `onLeaveBack`: run `flyCardsOut()`

### `flyCardsIn()` — GSAP staggered entry with spring physics
```ts
function flyCardsIn() {
  cards.forEach((card, i) => {
    const el = cardRefs.current[i]
    if (!el) return

    // Starting position: off-screen based on entryFrom
    const startX = card.from === 'left'   ? -window.innerWidth * 0.7
                 : card.from === 'right'  ?  window.innerWidth * 0.7
                 : 0
    const startY = card.from === 'bottom' ?  window.innerHeight * 0.8
                 : (Math.random() - 0.5) * 200  // slight vertical variance

    const startRot = card.from === 'left'  ? card.finalRotation - 25
                   : card.from === 'right' ? card.finalRotation + 25
                   : card.finalRotation - 10

    gsap.fromTo(el,
      {
        x        : startX,
        y        : startY,
        rotation : startRot,
        opacity  : 1,
        scale    : 0.85,
      },
      {
        x        : card.finalX,
        y        : card.finalY,
        rotation : card.finalRotation,
        scale    : 1,
        duration : 1.1,
        delay    : card.delay,
        ease     : 'back.out(1.4)',   // KEY: elastic overshoot = physical feel
        // Each card slightly overshoots its final rotation then settles
      }
    )
  })
}
```

### `flyCardsOut()` — All cards exit together (same direction, quick)
```ts
function flyCardsOut() {
  gsap.to(cardRefs.current, {
    x        : window.innerWidth * 0.9,  // all exit right
    y        : (i) => -100 + i * 30,     // staggered vertical spread
    rotation : (i) => cards[i].finalRotation + 15,
    opacity  : 0,
    duration : 0.65,
    stagger  : 0.05,
    ease     : 'power3.in',
  })
}
```

### Card DOM structure
Each card is a `<div>` absolutely positioned in the CENTER of the section
(not relative to edges — center is the anchor):
```tsx
<CardContainer>  {/* position:relative, 100% width/height */}
  <CardAnchor>   {/* position:absolute, top:50%, left:50%, transform: translate(-50%,-50%) */}
    {cards.map((card, i) => (
      <Card
        key={i}
        ref={(el) => { cardRefs.current[i] = el }}
        style={{
          position : 'absolute',
          width    : card.w,
          height   : card.h,
          zIndex   : card.z,
          // GSAP controls x, y, rotation — don't set them in CSS
        }}
      >
        <Image src={card.src} fill style={{ objectFit: 'cover' }} alt="" />
      </Card>
    ))}
  </CardAnchor>
</CardContainer>
```

Cards have NO border-radius (they are rectangular prints/photos).
Cards have a subtle box-shadow: `0 12px 40px rgba(0,0,0,0.18)`.

### Auto-loop while section is visible
After `flyCardsIn()` completes (~1.8s for last card to land), wait 2.5s,
then run `flyCardsOut()`. After `flyCardsOut()` completes (~0.8s), wait 1s,
then run `flyCardsIn()` again. Repeat infinitely while section is in view.
Use a ref (`loopRef`) to store the setTimeout IDs so you can clear them
when `onLeave` fires.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## GSAP IMPORTS — Register These Plugins
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

```ts
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// In a useEffect at component mount:
gsap.registerPlugin(ScrollTrigger)
```

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## STYLED-COMPONENTS — Key Pieces
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

```ts
// Section shell
export const CtaSection = styled.section`
  position: relative;
  width: 100%;
  height: 100vh;
  background: #FAFAF8;
  color: #0a0a0a;
  overflow: hidden;
`

// "NOW" pill button — outline only, fills on hover
export const NowButton = styled.a`
  display: inline-block;
  border: 3px solid #0a0a0a;
  border-radius: 999px;
  padding: 10px 52px;
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(72px, 8vw, 110px);
  line-height: 1;
  color: #0a0a0a;
  text-decoration: none;
  cursor: pointer;
  background: transparent;
  transition: background 0.32s ease, color 0.32s ease;

  &:hover {
    background: #0a0a0a;
    color: #FAFAF8;
  }
`

// Card wrapper (GSAP-controlled)
export const CardEl = styled.div`
  position: absolute;
  overflow: hidden;
  box-shadow: 0 12px 40px rgba(0, 0, 0, 0.18);
  /* NO border-radius — raw rectangular photo prints */
  will-change: transform;
`

// Footer email bar
export const FooterBar = styled.div`
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 110px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 48px;
  border-top: 1px solid rgba(0,0,0,0.12);
`

export const EmailCta = styled.a`
  font-family: 'Bebas Neue', sans-serif;
  font-size: clamp(48px, 5.5vw, 80px);
  letter-spacing: 0.02em;
  color: #0a0a0a;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 24px;

  .arrow {
    display: inline-block;
    transition: transform 0.3s ease;
    font-size: 0.75em;
  }

  &:hover .arrow {
    transform: translateX(10px);
  }
`
```

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## TAILWIND USAGE (layout utilities only)
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Use Tailwind only for:
- `absolute`, `relative`, `fixed` positioning
- `inset-0`, `top-0`, `left-0`, etc.
- `flex`, `items-center`, `justify-between`
- `object-cover` on `<Image>`
- `overflow-hidden` on card wrappers
- `w-full`, `h-full`, `h-screen`

Do NOT use Tailwind for colours, typography, or animations.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## FILE STRUCTURE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

```
components/
  CtaSection/
    CtaSection.tsx          ← 'use client', main component
    CtaSection.styled.ts    ← all styled-components
    cardData.ts             ← card config array (images, positions, rotations)
    index.ts                ← barrel export
```

Then in your page:
```tsx
// app/page.tsx or app/work/page.tsx
import WorkHero  from '@/components/WorkHero'
import CtaSection from '@/components/CtaSection'

export default function Page() {
  return (
    <>
      <WorkHero />
      <CtaSection />
    </>
  )
}
```

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## CRITICAL IMPLEMENTATION NOTES
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

1. **GSAP context cleanup** — wrap all GSAP in `gsap.context()` inside useEffect
   and return `ctx.revert()` to prevent memory leaks on unmount:
   ```ts
   useEffect(() => {
     const ctx = gsap.context(() => {
       gsap.registerPlugin(ScrollTrigger)
       // ... all GSAP code here
     }, sectionRef)
     return () => ctx.revert()
   }, [])
   ```

2. **cardRefs** — use `useRef<(HTMLDivElement | null)[]>([])` to store refs
   to each card DOM element for direct GSAP targeting.

3. **Cards start off-screen** — on mount, set all cards to their start
   positions immediately with `gsap.set()` so they're invisible until ScrollTrigger fires:
   ```ts
   gsap.set(cardRefs.current, { x: window.innerWidth, opacity: 1 })
   ```

4. **Loop cleanup** — store all setTimeout IDs in an array ref and call
   `clearTimeout()` on each in the ScrollTrigger `onLeave` and `onLeaveBack`
   callbacks, and in the useEffect cleanup function.

5. **ease: 'back.out(1.4)'** — this is the KEY easing that makes cards feel
   physical. The 1.4 overshoot creates the bounce/settle effect that makes
   it look like the card has mass and physically lands on the pile.

6. **z-index layering** — the last card in the array should have the highest
   z-index and appear to land "on top" of the pile. Cards that arrive later
   (higher delay) = higher z-index.

7. **Section overflow** — set `overflow: hidden` on CtaSection so cards
   flying in from off-screen don't create scrollbars.

8. **Do NOT use CSS scroll-snap** — the hero uses programmatic scroll management.
   The CTA section should just be a normal block-level element below the hero.
   Remove `overflow: hidden` from `body` when both sections coexist so the
   user can actually scroll between them.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
## DO NOT
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

- Do NOT use CSS animations for the card scatter — GSAP only
- Do NOT use framer-motion
- Do NOT add border-radius to cards (they are flat photo prints)
- Do NOT use the same rotation for multiple cards (each must be unique)
- Do NOT trigger the animation on hover — ScrollTrigger only
- Do NOT use Intersection Observer — use GSAP ScrollTrigger
- Do NOT use `position: fixed` on cards
- Do NOT forget to register ScrollTrigger plugin before using it
- Do NOT use inline styles for animation state — let GSAP own the transform
