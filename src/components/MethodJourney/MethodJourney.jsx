'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

// Using existing project images to show "Studio Vibe"
import { PROJECTS } from '@/data/projects';

export default function MethodJourney() {
    const containerRef = useRef(null);
    const heroTitleRef = useRef(null);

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

        // Massive heading reveal that scales down slightly
        tl.fromTo(
            heroTitleRef.current,
            { opacity: 0, y: 150, scale: 1.2 },
            { opacity: 1, y: 0, scale: 1, duration: 2, delay: 0.2 }
        );

        // Subtext fade in
        tl.fromTo(
            '.hero-subtext',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 1, stagger: 0.2 },
            '-=1.2'
        );

        // 3. Process Steps Scroll Animation
        const steps = gsap.utils.toArray('.process-step');
        steps.forEach((step) => {
            gsap.fromTo(
                step,
                { opacity: 0.2, y: 50 },
                {
                    opacity: 1,
                    y: 0,
                    duration: 1,
                    scrollTrigger: {
                        trigger: step,
                        start: 'top 60%',
                        end: 'top 30%',
                        scrub: true, // Smooth scrub as user scrolls
                    },
                }
            );
        });

        // 4. Horizontal Image Marquee (Studio Vibe)
        const marqueeContainer = document.querySelector('.marquee-container');
        const marqueeInner = document.querySelector('.marquee-inner');

        if (marqueeContainer && marqueeInner) {
            // How far we need to scroll to see the whole strip
            const scrollDistance = marqueeInner.scrollWidth - window.innerWidth;

            gsap.to(marqueeInner, {
                x: -scrollDistance,
                ease: 'none',
                scrollTrigger: {
                    trigger: marqueeContainer,
                    start: 'top top',
                    end: `+=${scrollDistance}`, // Pin duration 
                    pin: true,
                    scrub: 1, // Smooth scrub
                }
            });
        }

        return () => {
            ScrollTrigger.getAll().forEach((t) => t.kill());
            gsap.ticker.remove((time) => lenis.raf(time * 1000));
            lenis.destroy();
        };
    }, []);

    return (
        <section ref={containerRef} className="relative w-full min-h-screen bg-black">
            {/* HERO SECTION */}
            <div className="relative w-full h-screen flex flex-col justify-center px-6 md:px-12 pt-32 overflow-hidden">
                <div className="container mx-auto">
                    <h1
                        ref={heroTitleRef}
                        className="text-[14vw] md:text-[12vw] font-bold leading-[0.85] tracking-tighter uppercase m-0 opacity-90 text-center md:text-left will-change-transform"
                    >
                        Our<br />Approach
                    </h1>

                    <div className="mt-16 md:mt-24 max-w-2xl text-lg md:text-2xl font-light leading-relaxed opactiy-80">
                        <p className="hero-subtext mb-6">
                            We believe that truly excellent digital experiences live at the intersection of stunning aesthetics and flawless engineering.
                        </p>
                        <p className="hero-subtext">
                            At Webnexis, our method is rooted in collaboration, precision, and an unyielding commitment to the $50,000 standard.
                        </p>
                    </div>
                </div>
            </div>

            {/* STICKY PROCESS SECTION */}
            <div className="relative w-full bg-black text-white px-6 md:px-12 py-32">
                <div className="container mx-auto flex flex-col md:flex-row gap-20">

                    {/* Left Side: Sticky Title */}
                    <div className="w-full md:w-1/3">
                        <div className="sticky top-40">
                            <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter leading-none mb-6">
                                The<br />Method
                            </h2>
                            <p className="text-white/50 text-sm tracking-widest uppercase mb-12">
                                4 Phases to Excellence
                            </p>
                        </div>
                    </div>

                    {/* Right Side: Scrollable Steps */}
                    <div className="w-full md:w-2/3 flex flex-col gap-40 pb-40">
                        {/* Step 1 */}
                        <div className="process-step">
                            <div className="text-[11px] uppercase tracking-[0.2em] font-bold opacity-50 mb-6">
                                01 — Discovery
                            </div>
                            <h3 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-8 leading-none">
                                Excavating the Core
                            </h3>
                            <p className="text-lg md:text-xl font-light leading-relaxed text-white/80 max-w-xl">
                                We begin by immersing ourselves in your brand\brand'sapos;s ecosystem. We analyze your market position, identify the friction points, and uncover the latent potential that will fuel the entire creative process.
                            </p>
                        </div>

                        {/* Step 2 */}
                        <div className="process-step">
                            <div className="text-[11px] uppercase tracking-[0.2em] font-bold opacity-50 mb-6">
                                02 — Strategy
                            </div>
                            <h3 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-8 leading-none">
                                Architecting the Blueprint
                            </h3>
                            <p className="text-lg md:text-xl font-light leading-relaxed text-white/80 max-w-xl">
                                Insights are transformed into an actionable roadmap. We define the brand narrative, establish technical requirements, and plot a flawless user journey designed for maximum conversion and emotional resonance.
                            </p>
                        </div>

                        {/* Step 3 */}
                        <div className="process-step">
                            <div className="text-[11px] uppercase tracking-[0.2em] font-bold opacity-50 mb-6">
                                03 — Design
                            </div>
                            <h3 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-8 leading-none">
                                Visualizing the Future
                            </h3>
                            <p className="text-lg md:text-xl font-light leading-relaxed text-white/80 max-w-xl">
                                Where aesthetics meet intent. Our designers craft a bespoke, premium visual identity. From micro-typography to striking WebGL concepts, every pixel is engineered to command attention and exude luxury.
                            </p>
                        </div>

                        {/* Step 4 */}
                        <div className="process-step">
                            <div className="text-[11px] uppercase tracking-[0.2em] font-bold opacity-50 mb-6">
                                04 — Engineering
                            </div>
                            <h3 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-8 leading-none">
                                Breathing Life Into Logic
                            </h3>
                            <p className="text-lg md:text-xl font-light leading-relaxed text-white/80 max-w-xl">
                                The design is meticulously translated into code. We leverage modern frameworks, GSAP animations, and custom shaders to build a lightning-fast, highly interactive platform that responds organically to the user.
                            </p>
                        </div>
                    </div>

                </div>
            </div>

            {/* HORIZONTAL MARQUEE SECTION */}
            <div className="marquee-container w-full h-screen bg-black overflow-hidden flex items-center relative">

                {/* Optional overlay text */}
                <div className="absolute inset-0 z-10 flex flex-col justify-center items-center pointer-events-none mix-blend-difference">
                    <h2 className="text-[10vw] font-bold uppercase tracking-tighter leading-none text-white whitespace-nowrap">
                        The Studio Vibe
                    </h2>
                </div>

                <div className="marquee-inner flex gap-10 px-10 h-[60vh] md:h-[70vh]">
                    {PROJECTS.map((project, i) => (
                        <div key={project.id} className="relative w-[70vw] md:w-[40vw] h-full flex-shrink-0">
                            <Image
                                src={project.image}
                                alt={`Studio Vibe ${i + 1}`}
                                fill
                                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                                sizes="(max-width: 768px) 70vw, 40vw"
                                unoptimized
                            />
                        </div>
                    ))}
                    {/* Add a few more clones for extra length if needed */}
                    {PROJECTS.slice(0, 3).map((project, i) => (
                        <div key={`clone-${i}`} className="relative w-[70vw] md:w-[40vw] h-full flex-shrink-0">
                            <Image
                                src={project.image}
                                alt={`Studio Vibe Clone`}
                                fill
                                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                                sizes="(max-width: 768px) 70vw, 40vw"
                                unoptimized
                            />
                        </div>
                    ))}
                </div>
            </div>

        </section>
    );
}
