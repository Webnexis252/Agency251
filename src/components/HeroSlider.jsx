'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import gsap from 'gsap';
import Image from 'next/image';
import Link from 'next/link';
import { PROJECTS } from '@/data/projects';

export default function HeroSlider() {
    const containerRef = useRef(null);
    const cursorRef = useRef(null);
    const cursorIconRef = useRef(null);
    const slidesRef = useRef([]);
    const isAnimating = useRef(false);

    const [activeIndex, setActiveIndex] = useState(0);
    const [cursorSide, setCursorSide] = useState(null);

    const totalSlides = PROJECTS.length;

    // Go to next slide with GSAP cross-fade
    const goTo = useCallback((nextIdx) => {
        if (isAnimating.current) return;
        isAnimating.current = true;

        const currentSlide = slidesRef.current[activeIndex];
        const nextSlide = slidesRef.current[nextIdx];
        if (!currentSlide || !nextSlide) {
            isAnimating.current = false;
            return;
        }

        const nextImg = nextSlide.querySelector('img');

        // Prepare next slide: behind current, scaled up
        gsap.set(nextSlide, { zIndex: 2, opacity: 1 });
        if (nextImg) gsap.set(nextImg, { scale: 1.12 });

        // Fade in next slide while scaling image to 1
        const tl = gsap.timeline({
            onComplete: () => {
                gsap.set(currentSlide, { zIndex: 1, opacity: 0 });
                gsap.set(nextSlide, { zIndex: 3 });
                setActiveIndex(nextIdx);
                isAnimating.current = false;
            }
        });

        tl.to(nextSlide, { duration: 1.0, opacity: 1, ease: 'power3.inOut' }, 0);
        if (nextImg) tl.to(nextImg, { duration: 1.2, scale: 1, ease: 'power3.inOut' }, 0);
        tl.to(currentSlide, { duration: 0.8, opacity: 0, ease: 'power3.inOut' }, 0);
    }, [activeIndex]);

    const goPrev = useCallback(() => {
        const prevIdx = (activeIndex - 1 + totalSlides) % totalSlides;
        goTo(prevIdx);
    }, [activeIndex, totalSlides, goTo]);

    const goNext = useCallback(() => {
        const nextIdx = (activeIndex + 1) % totalSlides;
        goTo(nextIdx);
    }, [activeIndex, totalSlides, goTo]);

    // Handle click navigation (left half = prev, right half = next)
    const handleClick = useCallback(() => {
        if (cursorSide === 'left') goPrev();
        else if (cursorSide === 'right') goNext();
    }, [cursorSide, goPrev, goNext]);

    // Keyboard navigation
    useEffect(() => {
        const onKey = (e) => {
            if (e.key === 'ArrowRight') goNext();
            if (e.key === 'ArrowLeft') goPrev();
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    }, [goNext, goPrev]);

    // Initialize slide z-indices
    useEffect(() => {
        slidesRef.current.forEach((slide, i) => {
            if (!slide) return;
            gsap.set(slide, {
                zIndex: i === 0 ? 3 : 1,
                opacity: i === 0 ? 1 : 0,
            });
            const img = slide.querySelector('img');
            if (img) gsap.set(img, { scale: i === 0 ? 1 : 1.12 });
        });
    }, []);

    // Mouse tracking for custom cursor
    useEffect(() => {
        const container = containerRef.current;
        const cursor = cursorRef.current;
        const icon = cursorIconRef.current;
        if (!container || !cursor || !icon) return;

        gsap.set(icon, { opacity: 0, scale: 0.5 });

        const onMove = (e) => {
            gsap.set(cursor, { x: e.clientX, y: e.clientY });
            setCursorSide(e.clientX > window.innerWidth / 2 ? 'right' : 'left');
        };

        const onEnter = () => gsap.to(icon, { duration: 0.3, scale: 1, opacity: 1, ease: 'power3.out' });
        const onLeave = () => {
            gsap.to(icon, { duration: 0.3, opacity: 0, scale: 0.3 });
            setCursorSide(null);
        };

        container.addEventListener('mousemove', onMove);
        container.addEventListener('mouseenter', onEnter);
        container.addEventListener('mouseleave', onLeave);
        return () => {
            container.removeEventListener('mousemove', onMove);
            container.removeEventListener('mouseenter', onEnter);
            container.removeEventListener('mouseleave', onLeave);
        };
    }, []);

    // Rotate cursor arrow left/right
    useEffect(() => {
        const icon = cursorIconRef.current;
        if (!icon) return;
        if (cursorSide === 'right') gsap.to(icon, { duration: 0.3, rotation: 0, ease: 'power2.out' });
        else if (cursorSide === 'left') gsap.to(icon, { duration: 0.3, rotation: 180, ease: 'power2.out' });
    }, [cursorSide]);

    const activeProject = PROJECTS[activeIndex] || PROJECTS[0];

    return (
        <section
            ref={containerRef}
            className="relative w-full h-screen bg-black overflow-hidden"
            style={{ cursor: 'none' }}
            onClick={handleClick}
        >
            {/* Slide Stack */}
            {PROJECTS.map((project, i) => (
                <div
                    key={project.id}
                    ref={(el) => { slidesRef.current[i] = el; }}
                    className="absolute inset-0"
                    style={{ zIndex: 1, opacity: 0 }}
                >
                    <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover"
                        priority={i < 3}
                        sizes="100vw"
                        unoptimized
                    />
                    {/* Dark gradient overlay for readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />
                </div>
            ))}

            {/* Info Overlay */}
            <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-end px-6 md:px-10 pb-8 md:pb-10 text-white">

                {/* Tags — vertical on desktop, horizontal on mobile */}
                <div className="hidden md:block absolute left-10 bottom-28 -rotate-90 origin-bottom-left text-[11px] uppercase tracking-[0.2em] whitespace-nowrap font-bold opacity-70">
                    {activeProject.tags?.join(', ')}
                </div>
                <div className="flex md:hidden gap-3 mb-4 text-[10px] uppercase tracking-widest font-bold opacity-70">
                    {activeProject.tags?.map((tag, i) => (
                        <span key={i}>{tag}</span>
                    ))}
                </div>

                {/* Bottom Row */}
                <div className="w-full flex justify-between items-end">
                    <div className="flex gap-4 items-end">
                        {/* Pagination */}
                        <div className="text-[11px] uppercase tracking-[0.2em] mb-2 md:mb-3 font-bold opacity-70">
                            {(activeIndex + 1).toString().padStart(2, '0')} / {totalSlides.toString().padStart(2, '0')}
                        </div>
                        {/* Project Title */}
                        <h1 className="text-[11vw] md:text-[7vw] font-bold leading-[0.85] tracking-tighter uppercase m-0">
                            {activeProject.title}
                        </h1>
                    </div>

                    {/* VIEW Badge — oval pill (like reference image) */}
                    <Link href="/work" className="pointer-events-auto mb-2">
                        <div className="border-2 border-white rounded-full px-5 py-2 md:px-8 md:py-3 flex items-center justify-center group hover:bg-white hover:text-black transition-all duration-300">
                            <span className="text-[12px] md:text-[14px] uppercase tracking-[0.2em] font-bold -rotate-12 inline-block">VIEW</span>
                        </div>
                    </Link>
                </div>
            </div>

            {/* Custom Cursor */}
            <div
                ref={cursorRef}
                className="fixed z-50 pointer-events-none"
                style={{ top: 0, left: 0, transform: 'translate(-50%, -50%)' }}
            >
                <div
                    ref={cursorIconRef}
                    className="w-12 h-12 rounded-full border border-white/60 flex items-center justify-center backdrop-blur-sm"
                >
                    <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                        <path d="M1 5H13M13 5L9 1M13 5L9 9" stroke="white" strokeWidth="1.5" />
                    </svg>
                </div>
            </div>
        </section>
    );
}
