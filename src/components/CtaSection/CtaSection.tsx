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

import { PROJECTS } from '@/data/projects';

// ── Card config — real project images ──────────
const CARDS = [
    { src: PROJECTS[0].image, w: 360, h: 240, fx: -80, fy: -30, rot: -16, from: 'right', delay: 0, z: 1 },
    { src: PROJECTS[1].image, w: 320, h: 210, fx: -10, fy: 40, rot: 12, from: 'left', delay: 0.15, z: 2 },
    { src: PROJECTS[2].image, w: 400, h: 260, fx: 50, fy: -20, rot: -8, from: 'bottom', delay: 0.30, z: 3 },
    { src: PROJECTS[3].image, w: 340, h: 230, fx: -60, fy: 60, rot: 18, from: 'left', delay: 0.45, z: 4 },
] as const

export default function CtaSection() {
    const sectionRef = useRef<HTMLElement>(null)
    const cardRefs = useRef<(HTMLDivElement | null)[]>([])
    const tl = useRef<gsap.core.Timeline | null>(null)

    // Initialize cards off-screen
    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.set(cardRefs.current.filter(Boolean), {
                x: window.innerWidth,
                opacity: 0,
            })
        }, sectionRef)
        return () => ctx.revert()
    }, [])

    const handleMouseEnter = () => {
        // Kill any existing exit animations
        gsap.killTweensOf(cardRefs.current)

        CARDS.forEach((card, i) => {
            const el = cardRefs.current[i]
            if (!el) return

            const W = window.innerWidth
            const H = window.innerHeight

            const startX = card.from === 'left' ? -W * 0.75
                : card.from === 'right' ? W * 0.75
                    : 0
            const startY = card.from === 'bottom' ? H * 0.8
                : (i % 2 === 0 ? -80 : 80)
            const startRot = card.rot + (card.from === 'left' ? -20 : card.from === 'right' ? 20 : -10)

            gsap.fromTo(
                el,
                { x: startX, y: startY, rotation: startRot, scale: 0.82, opacity: 1 },
                {
                    x: card.fx,
                    y: card.fy,
                    rotation: card.rot,
                    scale: 1,
                    duration: 1.1,
                    delay: card.delay,
                    ease: 'back.out(1.4)',
                    overwrite: true,
                }
            )
        })
    }

    const handleMouseLeave = () => {
        gsap.killTweensOf(cardRefs.current)

        CARDS.forEach((card, i) => {
            const el = cardRefs.current[i]
            if (!el) return

            const W = window.innerWidth
            const H = window.innerHeight

            // Scatter back to their incoming directions, but slowly
            const endX = card.from === 'left' ? -W * 0.8
                : card.from === 'right' ? W * 0.8
                    : (i % 2 === 0 ? -W * 0.8 : W * 0.8)

            const endY = card.from === 'bottom' ? H * 0.8
                : (i % 2 === 0 ? -H * 0.5 : H * 0.5)

            gsap.to(el, {
                x: endX,
                y: endY,
                rotation: card.rot * 2.5,
                opacity: 0,
                duration: 1.8,   // Slow scatter
                ease: 'power2.out',
                overwrite: true,
            })
        })
    }

    return (
        <Section ref={sectionRef}>

            {/* ── CTA Copy — top right ──────────────────────────────── */}
            <CtaCopy>
                <HeadlineStack
                    onMouseEnter={handleMouseEnter}
                    onMouseLeave={handleMouseLeave}
                    className="cursor-pointer"
                >
                    <span className="line">START</span>
                    <span className="line">YOUR PROJECT</span>
                    <NowButton href="/contact">
                        NOW
                    </NowButton>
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
                <EmailCta href="mailto:webnexisbuilds@gmail.com">
                    WEBNEXISBUILDS@GMAIL.COM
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
