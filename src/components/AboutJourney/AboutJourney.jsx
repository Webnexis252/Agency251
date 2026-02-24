'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export default function AboutJourney() {
    const containerRef = useRef(null);
    const heroTitleRef = useRef(null);
    const heroSubRef = useRef(null);

    useEffect(() => {
        // 1. Initialize Lenis for smooth window scrolling
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            direction: 'vertical',
            gestureDirection: 'vertical',
            smooth: true,
            mouseMultiplier: 1,
            smoothTouch: false,
            touchMultiplier: 2,
        });

        lenis.on('scroll', ScrollTrigger.update);

        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });
        gsap.ticker.lagSmoothing(0);

        // 2. Hero Intro Animation
        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

        tl.fromTo(
            heroTitleRef.current.children,
            { opacity: 0, y: 150, rotateX: -45 },
            { opacity: 1, y: 0, rotateX: 0, duration: 1.5, stagger: 0.2, ease: 'power4.out' }
        );

        tl.fromTo(
            heroSubRef.current,
            { opacity: 0, y: 50 },
            { opacity: 1, y: 0, duration: 1.5, ease: 'power3.out' },
            "-=0.8"
        );

        // 3. 10x ROI Waterfall Scroll Reveal
        const statementLines = gsap.utils.toArray('.statement-line');
        statementLines.forEach((line) => {
            gsap.fromTo(
                line,
                { opacity: 0.1, y: 100 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1.5,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: line,
                        start: 'top 85%',
                        end: 'top 40%',
                        scrub: true,
                    },
                }
            );
        });

        // 4. Transformation Phases Scroll Animation
        const phases = gsap.utils.toArray('.growth-phase');
        phases.forEach((phase) => {
            gsap.fromTo(
                phase,
                { opacity: 0.2, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    scrollTrigger: {
                        trigger: phase,
                        start: 'top 60%',
                        end: 'top 30%',
                        scrub: true,
                    },
                }
            );
        });

        return () => {
            ScrollTrigger.getAll().forEach((t) => t.kill());
            gsap.ticker.remove((time) => lenis.raf(time * 1000));
            lenis.destroy();
        };
    }, []);

    return (
        <section ref={containerRef} className="relative w-full min-h-screen bg-black overflow-hidden perspective-1000">
            {/* HERO SECTION */}
            <div className="relative w-full min-h-screen flex flex-col justify-center px-6 md:px-12 pt-32 z-10">
                <div className="container mx-auto">
                    <h1
                        ref={heroTitleRef}
                        className="text-[10vw] md:text-[8vw] font-bold leading-[0.85] tracking-tighter uppercase m-0 opacity-90 text-center md:text-left will-change-transform flex flex-col"
                    >
                        <span className="block origin-bottom">We don't just</span>
                        <span className="block origin-bottom text-white/50">build websites.</span>
                    </h1>
                    <div
                        ref={heroSubRef}
                        className="mt-16 text-3xl md:text-5xl lg:text-7xl font-bold tracking-tighter uppercase text-center md:text-left"
                    >
                        We engineer <span className="text-white">10x Growth.</span>
                    </div>
                </div>
            </div>

            {/* THE 10X ROI WATERFALL */}
            <div className="relative w-full min-h-[150vh] bg-black text-white px-6 md:px-12 py-32 flex flex-col justify-center items-center z-20">
                <div className="container mx-auto max-w-5xl">
                    <div className="text-[11px] uppercase tracking-[0.2em] font-bold opacity-50 mb-20 text-center">
                        The Reality
                    </div>

                    <div className="flex flex-col gap-8 md:gap-12">
                        <h2 className="statement-line text-4xl md:text-7xl lg:text-[6vw] font-bold leading-[0.9] tracking-tighter uppercase text-center">
                            Your digital presence
                        </h2>
                        <h2 className="statement-line text-4xl md:text-7xl lg:text-[6vw] font-bold leading-[0.9] tracking-tighter uppercase text-center text-white/70">
                            is leaking revenue.
                        </h2>
                        <h2 className="statement-line text-4xl md:text-7xl lg:text-[6vw] font-bold leading-[0.9] tracking-tighter uppercase text-center text-white/40 mt-12 md:mt-24">
                            A <span className="text-white">premium site</span> isn't
                        </h2>
                        <h2 className="statement-line text-4xl md:text-7xl lg:text-[6vw] font-bold leading-[0.9] tracking-tighter uppercase text-center text-white/20">
                            an expense. It's the
                        </h2>
                        <h2 className="statement-line text-4xl md:text-7xl lg:text-[6vw] font-bold leading-[0.9] tracking-tighter uppercase text-center text-white/10">
                            architecture for a
                        </h2>
                        <h2 className="statement-line text-4xl md:text-7xl lg:text-[6vw] font-bold leading-[0.9] tracking-tighter uppercase text-center mt-12 md:mt-24">
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white/20 via-white to-white/20">7-figure return.</span>
                        </h2>
                    </div>
                </div>
            </div>

            {/* TRANSFORMATION SPLIT SECTION */}
            <div className="relative w-full bg-black text-white px-6 md:px-12 py-32 z-20 pb-48">
                <div className="container mx-auto flex flex-col md:flex-row gap-20">

                    {/* Left Side: Sticky Title */}
                    <div className="w-full md:w-1/3">
                        <div className="sticky top-40">
                            <h2 className="text-5xl md:text-7xl lg:text-[5vw] font-bold uppercase tracking-tighter leading-none mb-6">
                                The<br />Webnexis<br />Effect
                            </h2>
                            <p className="text-white/50 text-sm tracking-widest uppercase mb-12">
                                3 Phases to 10x ROI
                            </p>
                        </div>
                    </div>

                    {/* Right Side: Scrollable Growth Phases */}
                    <div className="w-full md:w-2/3 flex flex-col gap-40 pb-40">
                        {/* Phase 1 */}
                        <div className="growth-phase">
                            <div className="text-[11px] uppercase tracking-[0.2em] font-bold opacity-50 mb-6">
                                01 — Authority
                            </div>
                            <h3 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-8 leading-none">
                                Unquestionable Dominance
                            </h3>
                            <p className="text-lg md:text-2xl font-light leading-relaxed text-white/80 max-w-xl">
                                We immediately elevate your brand perception. By shedding the average and embracing elite, bespoke design, we position you as the premium, unquestionable choice in your market from second zero.
                            </p>
                        </div>

                        {/* Phase 2 */}
                        <div className="growth-phase">
                            <div className="text-[11px] uppercase tracking-[0.2em] font-bold opacity-50 mb-6">
                                02 — Conversion
                            </div>
                            <h3 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-8 leading-none">
                                Psychological Architecture
                            </h3>
                            <p className="text-lg md:text-2xl font-light leading-relaxed text-white/80 max-w-xl">
                                Traffic without trust is worthless. Every micro-interaction, GSAP animation, and piece of copy is meticulously engineered to guide high-ticket clients straight to the point of purchase.
                            </p>
                        </div>

                        {/* Phase 3 */}
                        <div className="growth-phase">
                            <div className="text-[11px] uppercase tracking-[0.2em] font-bold opacity-50 mb-6">
                                03 — Scale
                            </div>
                            <h3 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-8 leading-none">
                                Undeniable Momentum
                            </h3>
                            <p className="text-lg md:text-2xl font-light leading-relaxed text-white/80 max-w-xl">
                                Your new platform isn't just a brochure; it's a scalable digital asset. Built with modern, lightning-fast frameworks, it easily handles massive influxes of traffic, turning your brand into an undeniable industry force.
                            </p>
                        </div>
                    </div>

                </div>
            </div>

        </section>
    );
}
