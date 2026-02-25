'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

import {
  CtaSection as Section,
  CtaCopy,
  HeadlineStack,
  NowButton,
  Subtext,
  CardAnchor,
  CardEl,
  FooterBar,
  EmailCta,
  SocialLinks,
} from './CtaSection.styled'

// ── Card config — replace src with your real project images ──────────
const CARDS = [
  { src: 'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=600&q=80', w: 340, h: 220, fx: -60,  fy: -40, rot: -18, from: 'right',  delay: 0,    z: 1 },
  { src: 'https://images.unsplash.com/photo-1617654112368-307921291f42?w=600&q=80', w: 290, h: 190, fx: -20,  fy:  30, rot:  12, from: 'left',   delay: 0.13, z: 2 },
  { src: 'https://images.unsplash.com/photo-1559757175-0eb30cd8c063?w=600&q=80',    w: 380, h: 240, fx:  40,  fy: -20, rot:  -8, from: 'bottom', delay: 0.26, z: 3 },
  { src: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=600&q=80', w: 310, h: 210, fx: -100, fy:  60, rot:  20, from: 'left',   delay: 0.39, z: 4 },
  { src: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=600&q=80', w: 260, h: 180, fx:  80,  fy:  50, rot: -14, from: 'right',  delay: 0.52, z: 5 },
  { src: 'https://images.unsplash.com/photo-1604079628040-94301bb21b91?w=600&q=80', w: 420, h: 260, fx:  20,  fy: -10, rot:   6, from: 'right',  delay: 0.65, z: 6 },
] as const

export default function CtaSection() {
  const sectionRef  = useRef<HTMLElement>(null)
  const cardRefs    = useRef<(HTMLDivElement | null)[]>([])
  const loopTimers  = useRef<ReturnType<typeof setTimeout>[]>([])
  const isVisible   = useRef(false)

  useEffect(() => {
    // ── Cleanup any existing loop timers ─────────────────────────
    const clearLoop = () => {
      loopTimers.current.forEach(clearTimeout)
      loopTimers.current = []
    }

    // ── flyCardsIn: staggered entry with spring physics ──────────
    const flyCardsIn = () => {
      if (!isVisible.current) return

      CARDS.forEach((card, i) => {
        const el = cardRefs.current[i]
        if (!el) return

        const W = window.innerWidth
        const H = window.innerHeight

        // Start position — off-screen in entry direction
        const startX = card.from === 'left'   ? -W * 0.75
                     : card.from === 'right'  ?  W * 0.75
                     : 0
        const startY = card.from === 'bottom' ?  H * 0.8
                     : (i % 2 === 0 ? -80 : 80)
        const startRot = card.rot + (card.from === 'left' ? -20 : card.from === 'right' ? 20 : -10)

        gsap.fromTo(
          el,
          { x: startX, y: startY, rotation: startRot, scale: 0.82, opacity: 1 },
          {
            x        : card.fx,
            y        : card.fy,
            rotation : card.rot,
            scale    : 1,
            duration : 1.1,
            delay    : card.delay,
            ease     : 'back.out(1.4)',  // ← the physical overshoot bounce
            overwrite: 'auto',
          }
        )
      })

      // After all cards have landed, schedule exit
      const lastLandTime = (0.65 + 1.1) * 1000  // last delay + duration
      const exitTimer = setTimeout(() => {
        if (isVisible.current) flyCardsOut()
      }, lastLandTime + 2500)  // wait 2.5s after last card lands

      loopTimers.current.push(exitTimer)
    }

    // ── flyCardsOut: all cards exit right together ───────────────
    const flyCardsOut = () => {
      gsap.to(cardRefs.current.filter(Boolean), {
        x       : (i: number) => window.innerWidth * 0.85 + i * 30,
        y       : (i: number) => -80 + i * 25,
        rotation: (i: number) => CARDS[i]?.rot + 18 ?? 18,
        opacity : 0,
        duration: 0.62,
        stagger : 0.04,
        ease    : 'power3.in',
        overwrite: 'auto',
        onComplete: () => {
          if (!isVisible.current) return
          // Brief pause, then loop back in
          const reentryTimer = setTimeout(() => {
            if (isVisible.current) {
              // Reset opacity before flying in again
              gsap.set(cardRefs.current.filter(Boolean), { opacity: 1 })
              flyCardsIn()
            }
          }, 900)
          loopTimers.current.push(reentryTimer)
        },
      })
    }

    // ── GSAP context (cleanup-safe) ──────────────────────────────
    const ctx = gsap.context(() => {
      gsap.registerPlugin(ScrollTrigger)

      // Set all cards to their right-side start (hidden off-screen)
      gsap.set(cardRefs.current.filter(Boolean), {
        x: window.innerWidth,
        opacity: 1,
      })

      ScrollTrigger.create({
        trigger : sectionRef.current,
        start   : 'top 80%',
        end     : 'bottom 20%',
        onEnter      : () => { isVisible.current = true;  clearLoop(); flyCardsIn()  },
        onLeave      : () => { isVisible.current = false; clearLoop(); flyCardsOut() },
        onEnterBack  : () => { isVisible.current = true;  clearLoop(); flyCardsIn()  },
        onLeaveBack  : () => { isVisible.current = false; clearLoop(); flyCardsOut() },
      })
    }, sectionRef)

    return () => {
      clearLoop()
      ctx.revert()  // kills all GSAP + ScrollTrigger instances
    }
  }, [])

  return (
    <Section ref={sectionRef}>

      {/* ── CTA Copy — top right ──────────────────────────────── */}
      <CtaCopy>
        <HeadlineStack>
          <span className="line">START</span>
          <span className="line">YOUR PROJECT</span>
          <NowButton href="/contact">NOW</NowButton>
        </HeadlineStack>
      </CtaCopy>

      {/* ── Subtext — mid left ────────────────────────────────── */}
      <Subtext>
        Like what you see?<br />
        Contact us for enquiries<br />
        or just to say hola!
      </Subtext>

      {/* ── Scattered Project Cards — center ─────────────────── */}
      <CardAnchor aria-hidden>
        {CARDS.map((card, i) => (
          <CardEl
            key={i}
            ref={(el) => { cardRefs.current[i] = el }}
            style={{ width: card.w, height: card.h, zIndex: card.z }}
          >
            <Image
              src={card.src}
              alt=""
              fill
              sizes={`${card.w}px`}
              className="object-cover"
            />
          </CardEl>
        ))}
      </CardAnchor>

      {/* ── Footer bar — email + socials ─────────────────────── */}
      <FooterBar>
        <EmailCta href="mailto:hello@youragency.com">
          HELLO @YOURAGENCY.COM
          <span className="arrow">→</span>
        </EmailCta>
        <SocialLinks>
          <a href="#">IG</a>
          <a href="#">BE</a>
          <a href="#">IN</a>
        </SocialLinks>
      </FooterBar>

    </Section>
  )
}
