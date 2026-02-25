'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Image from 'next/image';

gsap.registerPlugin(ScrollTrigger);

import { PROJECTS } from '@/data/projects';

const SERVICES = [
    {
        num: '01',
        label: 'UI / UX Design',
        title: 'Intuitive by Design',
        desc: 'We craft pixel-perfect interfaces and seamless user journeys that convert visitors into loyal customers. Every interaction is mapped, prototyped, and refined to deliver an experience that feels effortless and premium.',
    },
    {
        num: '02',
        label: 'Web Development',
        title: 'Code That Performs',
        desc: 'From lightning-fast landing pages to complex web applications — we build responsive, SEO-optimized websites using modern frameworks like Next.js, React, and custom-coded solutions that load instantly and scale infinitely.',
    },
    {
        num: '03',
        label: 'Android App Development',
        title: 'Built for the Ecosystem',
        desc: 'Native and cross-platform Android applications engineered for performance, reliability, and stunning visuals. We leverage Kotlin, React Native, and Flutter to deliver apps that feel right at home on every device.',
    },
    {
        num: '04',
        label: 'iOS App Development',
        title: 'Elegance Meets Engineering',
        desc: 'We design and develop iOS applications that match Apple\'s exacting standards. From sleek animations to seamless Apple Pay integrations, every detail is polished to create an experience worthy of the App Store spotlight.',
    },
    {
        num: '05',
        label: 'Debugging / Management',
        title: 'Zero Downtime Promise',
        desc: 'Already have a product that needs fixing or ongoing support? We diagnose performance bottlenecks, squash critical bugs, and provide continuous maintenance so your digital products stay fast, stable, and secure.',
    },
    {
        num: '06',
        label: 'SEO',
        title: 'Dominate the Rankings',
        desc: 'We implement technical SEO, on-page optimization, and content strategies that drive organic traffic. From site-speed audits to schema markup and keyword architecture — we make sure your brand gets found first.',
    },
    {
        num: '07',
        label: 'Branding',
        title: 'Identity That Resonates',
        desc: 'Logos, color systems, typography, brand guidelines — we build cohesive visual identities that tell your story at a glance. Our branding work creates instant recognition and emotional connection with your audience.',
    },
    {
        num: '08',
        label: 'Social Media Marketing',
        title: 'Attention at Scale',
        desc: 'Strategic content creation, campaign management, and growth tactics across Instagram, LinkedIn, Twitter, and beyond. We turn your social presence into a revenue-driving machine with data-backed creative strategies.',
    },
];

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

        // 3. Service Steps Scroll Animation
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
                        scrub: true,
                    },
                }
            );
        });

        // 4. Horizontal Image Marquee
        const marqueeContainer = document.querySelector('.marquee-container');
        const marqueeInner = document.querySelector('.marquee-inner');

        if (marqueeContainer && marqueeInner) {
            const scrollDistance = marqueeInner.scrollWidth - window.innerWidth;

            gsap.to(marqueeInner, {
                x: -scrollDistance,
                ease: 'none',
                scrollTrigger: {
                    trigger: marqueeContainer,
                    start: 'top top',
                    end: `+=${scrollDistance}`,
                    pin: true,
                    scrub: 1,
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
                        Our<br />Services
                    </h1>

                    <div className="mt-16 md:mt-24 max-w-2xl text-lg md:text-2xl font-light leading-relaxed opacity-80">
                        <p className="hero-subtext mb-6">
                            From concept to launch and beyond — we offer a full spectrum of digital services engineered to elevate your brand and accelerate growth.
                        </p>
                        <p className="hero-subtext">
                            At Webnexis, every service is delivered with the same obsessive attention to detail, whether it&apos;s a single landing page or a complete digital transformation.
                        </p>
                    </div>
                </div>
            </div>

            {/* STICKY SERVICES SECTION */}
            <div className="relative w-full bg-black text-white px-6 md:px-12 py-32">
                <div className="container mx-auto flex flex-col md:flex-row gap-20">

                    {/* Left Side: Sticky Title */}
                    <div className="w-full md:w-1/3">
                        <div className="sticky top-40">
                            <h2 className="text-5xl md:text-7xl font-bold uppercase tracking-tighter leading-none mb-6">
                                What We<br />Do
                            </h2>
                            <p className="text-white/50 text-sm tracking-widest uppercase mb-12">
                                8 Core Services
                            </p>
                        </div>
                    </div>

                    {/* Right Side: Scrollable Service Cards */}
                    <div className="w-full md:w-2/3 flex flex-col gap-40 pb-40">
                        {SERVICES.map((service) => (
                            <div key={service.num} className="process-step">
                                <div className="text-[11px] uppercase tracking-[0.2em] font-bold opacity-50 mb-6">
                                    {service.num} — {service.label}
                                </div>
                                <h3 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-8 leading-none">
                                    {service.title}
                                </h3>
                                <p className="text-lg md:text-xl font-light leading-relaxed text-white/80 max-w-xl">
                                    {service.desc}
                                </p>
                            </div>
                        ))}
                    </div>

                </div>
            </div>

            {/* HORIZONTAL MARQUEE SECTION */}
            <div className="marquee-container w-full h-screen bg-black overflow-hidden flex items-center relative">

                {/* Overlay text */}
                <div className="absolute inset-0 z-10 flex flex-col justify-center items-center pointer-events-none mix-blend-difference">
                    <h2 className="text-[10vw] font-bold uppercase tracking-tighter leading-none text-white whitespace-nowrap">
                        Our Work Speaks
                    </h2>
                </div>

                <div className="marquee-inner flex gap-10 px-10 h-[60vh] md:h-[70vh]">
                    {PROJECTS.map((project, i) => (
                        <div key={project.id} className="relative w-[70vw] md:w-[40vw] h-full flex-shrink-0">
                            {project.video ? (
                                <video
                                    src={project.video}
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                                />
                            ) : (
                                <Image
                                    src={project.image}
                                    alt={`Project ${i + 1}`}
                                    fill
                                    className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                                    sizes="(max-width: 768px) 70vw, 40vw"
                                    unoptimized
                                />
                            )}
                        </div>
                    ))}
                    {PROJECTS.slice(0, 3).map((project, i) => (
                        <div key={`clone-${i}`} className="relative w-[70vw] md:w-[40vw] h-full flex-shrink-0">
                            {project.video ? (
                                <video
                                    src={project.video}
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                                />
                            ) : (
                                <Image
                                    src={project.image}
                                    alt={`Project Clone`}
                                    fill
                                    className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                                    sizes="(max-width: 768px) 70vw, 40vw"
                                    unoptimized
                                />
                            )}
                        </div>
                    ))}
                </div>
            </div>

        </section>
    );
}
