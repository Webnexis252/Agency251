'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import Image from 'next/image';
import { PROJECTS } from '@/data/projects';

// Register ScrollTrigger
gsap.registerPlugin(ScrollTrigger);

export default function WorkShowcase() {
    const containerRef = useRef(null);
    const cursorRef = useRef(null);
    const cursorIconRef = useRef(null);
    const listRef = useRef(null);

    // Check if we are hovering a project to show the "VIEW" cursor
    const [isHoveringProject, setIsHoveringProject] = useState(false);

    useEffect(() => {
        const container = containerRef.current;
        const cursor = cursorRef.current;
        const icon = cursorIconRef.current;
        if (!container || !cursor || !icon) return;

        // Custom Cursor Logic
        gsap.set(icon, { opacity: 0, scale: 0.5 });

        const onMove = (e) => {
            gsap.to(cursor, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1,
                ease: 'power2.out'
            });
        };

        const onEnter = () => {
            if (isHoveringProject) return;
            gsap.to(icon, { duration: 0.3, scale: 1, opacity: 1, ease: 'power3.out' });
        };

        const onLeave = () => {
            if (isHoveringProject) return;
            gsap.to(icon, { duration: 0.3, opacity: 0, scale: 0.3 });
        };

        window.addEventListener('mousemove', onMove);
        container.addEventListener('mouseenter', onEnter);
        container.addEventListener('mouseleave', onLeave);

        return () => {
            window.removeEventListener('mousemove', onMove);
            container.removeEventListener('mouseenter', onEnter);
            container.removeEventListener('mouseleave', onLeave);
        };
    }, [isHoveringProject]);

    // Handle hover states for the "VIEW" text inside the custom cursor
    useEffect(() => {
        const icon = cursorIconRef.current;
        if (!icon) return;

        if (isHoveringProject) {
            gsap.to(icon, {
                scale: 1.5,
                opacity: 1,
                duration: 0.3,
                ease: 'power3.out',
                backgroundColor: 'white',
                color: 'black'
            });
        } else {
            // Revert to normal custom cursor dot
            gsap.to(icon, {
                scale: 1,
                opacity: 1,
                duration: 0.3,
                ease: 'power3.out',
                backgroundColor: 'transparent',
                color: 'white'
            });
        }
    }, [isHoveringProject]);


    // Parallax & Reveal Animations
    useEffect(() => {
        // Initialize Lenis for smooth window scrolling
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

        // Sync Lenis with ScrollTrigger
        lenis.on('scroll', ScrollTrigger.update);

        // Sync GSAP ticker with Lenis
        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });

        gsap.ticker.lagSmoothing(0);

        const listItems = gsap.utils.toArray('.project-item');

        listItems.forEach((item) => {
            const imageContainer = item.querySelector('.project-image-container');
            const image = item.querySelector('.project-image');
            const title = item.querySelector('.project-title');
            const tags = item.querySelector('.project-tags');
            const index = item.querySelector('.project-index');

            // 1. Reveal Animation (Fade up when scrolling into view)
            gsap.fromTo(
                [imageContainer, title, tags, index],
                { y: 100, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 1.2,
                    stagger: 0.1,
                    ease: 'power4.out',
                    scrollTrigger: {
                        trigger: item,
                        start: 'top 85%',
                        end: 'top 50%',
                        toggleActions: 'play none none reverse',
                    }
                }
            );

            // 2. Image Parallax (Image moves slightly up within its container as page scrolls down)
            if (image) {
                gsap.to(image, {
                    yPercent: 20,
                    ease: 'none',
                    scrollTrigger: {
                        trigger: item,
                        start: 'top bottom', // Start when top of item hits bottom of viewport
                        end: 'bottom top',   // End when bottom of item hits top of viewport
                        scrub: true,
                    }
                });
            }
        });

        // Clean up ScrollTriggers and Lenis on unmount
        return () => {
            ScrollTrigger.getAll().forEach(t => t.kill());
            gsap.ticker.remove((time) => lenis.raf(time * 1000));
            lenis.destroy();
        };
    }, []);

    return (
        <section
            ref={containerRef}
            className="relative w-full min-h-screen bg-black pt-48 pb-40"
            style={{ cursor: 'none' }}
        >
            {/* Hero Heading */}
            <div className="container mx-auto px-6 md:px-12 mb-32 flex justify-center">
                <h1 className="text-[14vw] md:text-[12vw] font-bold leading-[0.85] tracking-tighter uppercase m-0 opacity-90 text-center">
                    Selected<br />Works
                </h1>
            </div>

            {/* Projects List */}
            <div ref={listRef} className="container mx-auto px-4 md:px-12 flex flex-col gap-16 md:gap-48 mt-24">
                {PROJECTS.map((project, i) => {
                    const isEven = i % 2 === 0;

                    return (
                        <div
                            key={project.id}
                            className={`project-item relative w-full flex flex-row group items-center ${isEven ? '' : 'flex-row-reverse'}`}
                            onMouseEnter={() => setIsHoveringProject(true)}
                            onMouseLeave={() => setIsHoveringProject(false)}
                        >
                            {/* Info Column */}
                            <div className={`w-5/12 md:w-5/12 lg:w-1/3 flex flex-col justify-end z-10 pointer-events-none pb-2 md:pb-4 ${isEven ? 'pr-3 md:pr-12 lg:pr-20' : 'pl-3 md:pl-12 lg:pl-20'}`}>
                                <div className="project-index text-[10px] md:text-[11px] uppercase tracking-[0.2em] font-bold opacity-50 mb-3 md:mb-8">
                                    {(i + 1).toString().padStart(2, '0')}
                                </div>

                                <div>
                                    <h2 className="project-title text-[4vw] md:text-[4vw] font-bold uppercase tracking-tighter mb-2 md:mb-6 leading-none transition-colors group-hover:text-gray-300">
                                        {project.title}
                                    </h2>
                                    <div className="project-tags hidden md:flex flex-wrap gap-2 text-[10px] uppercase tracking-[0.2em] opacity-70">
                                        {project.tags?.map((tag, idx) => (
                                            <span key={idx} className="border border-white/20 rounded-full px-4 py-1.5">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Image/Video Parallax Container */}
                            <div className="w-7/12 md:w-7/12 lg:w-2/3 project-image-container relative h-[30vw] md:h-[70vh] overflow-hidden cursor-none">
                                <div className="absolute inset-0 -top-[15%] -bottom-[15%] w-full h-[130%]">
                                    {project.video ? (
                                        <video
                                            src={project.video}
                                            autoPlay
                                            loop
                                            muted
                                            playsInline
                                            className="project-image w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                                        />
                                    ) : (
                                        <Image
                                            src={project.image}
                                            alt={project.title}
                                            fill
                                            className="project-image object-cover transition-transform duration-1000 group-hover:scale-105"
                                            sizes="(max-width: 768px) 100vw, 66vw"
                                            unoptimized
                                        />
                                    )}
                                    <div className="absolute inset-0 bg-black/30 transition-opacity duration-500 group-hover:opacity-10 pointer-events-none" />
                                </div>
                            </div>
                        </div>
                    );
                })}
            </div>

            {/* Custom Cursor */}
            <div
                ref={cursorRef}
                className="fixed top-0 left-0 z-50 pointer-events-none mix-blend-difference"
                style={{ transform: 'translate(-50%, -50%)' }}
            >
                <div
                    ref={cursorIconRef}
                    className="w-16 h-16 rounded-full border border-white/40 flex items-center justify-center backdrop-blur-sm transition-colors overflow-hidden"
                >
                    {isHoveringProject ? (
                        <span className="text-[10px] uppercase font-bold tracking-widest text-black">
                            View
                        </span>
                    ) : (
                        <span className="w-2 h-2 rounded-full bg-white block" />
                    )}
                </div>
            </div>
        </section>
    );
}
