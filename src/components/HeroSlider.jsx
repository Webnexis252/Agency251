'use client';

import { useRef, useEffect, useState, useCallback } from 'react';
import gsap from 'gsap';
import Image from 'next/image';
import Link from 'next/link';
import { PROJECTS } from '@/data/projects';

/*
  SLIDES array:
  - Slide 0: Intro video (no project info overlay)
  - Slide 1–4: Project slides (image or video based on project.video)
  
  Auto-advance rules:
  - Video slides → advance when video ends
  - Image slides → advance after 2s delay
  - Last slide stays (no auto-advance)
*/

const INTRO_VIDEO = '/videos/intro.mp4';

export default function HeroSlider() {
    const containerRef = useRef(null);
    const cursorRef = useRef(null);
    const cursorIconRef = useRef(null);
    const slidesRef = useRef([]);
    const videoRefs = useRef({}); // key: slide index, value: <video> element
    const isAnimating = useRef(false);
    const autoTimerRef = useRef(null);

    const [activeIndex, setActiveIndex] = useState(0);
    const [cursorSide, setCursorSide] = useState(null);

    // Total slides = 1 intro + PROJECTS.length
    const totalSlides = 1 + PROJECTS.length;

    // Map slide index → project (null for intro)
    const getProject = (idx) => (idx === 0 ? null : PROJECTS[idx - 1]);
    const isIntro = (idx) => idx === 0;
    const isVideoSlide = (idx) => {
        if (idx === 0) return true; // intro video
        const p = PROJECTS[idx - 1];
        return !!p?.video;
    };
    const isLastSlide = (idx) => idx === totalSlides - 1;

    // ── Slide transition ──────────────────────────────
    const goTo = useCallback((nextIdx) => {
        if (isAnimating.current || nextIdx === activeIndex) return;
        if (nextIdx < 0 || nextIdx >= totalSlides) return;
        isAnimating.current = true;

        // Clear any pending auto-advance timer
        if (autoTimerRef.current) {
            clearTimeout(autoTimerRef.current);
            autoTimerRef.current = null;
        }

        const currentSlide = slidesRef.current[activeIndex];
        const nextSlide = slidesRef.current[nextIdx];
        if (!currentSlide || !nextSlide) {
            isAnimating.current = false;
            return;
        }

        // Pause current video if any
        const curVideo = videoRefs.current[activeIndex];
        if (curVideo) {
            curVideo.pause();
        }

        // Prepare next slide
        const nextMedia = nextSlide.querySelector('img') || nextSlide.querySelector('video');
        gsap.set(nextSlide, { zIndex: 2, opacity: 1 });
        if (nextMedia && nextMedia.tagName === 'IMG') {
            gsap.set(nextMedia, { scale: 1.12 });
        }

        const tl = gsap.timeline({
            onComplete: () => {
                gsap.set(currentSlide, { zIndex: 1, opacity: 0 });
                gsap.set(nextSlide, { zIndex: 3 });
                setActiveIndex(nextIdx);
                isAnimating.current = false;

                // Play next video if applicable
                const nextVideo = videoRefs.current[nextIdx];
                if (nextVideo) {
                    nextVideo.currentTime = 0;
                    nextVideo.play().catch(() => { });
                }
            }
        });

        tl.to(nextSlide, { duration: 1.0, opacity: 1, ease: 'power3.inOut' }, 0);
        if (nextMedia && nextMedia.tagName === 'IMG') {
            tl.to(nextMedia, { duration: 1.2, scale: 1, ease: 'power3.inOut' }, 0);
        }
        tl.to(currentSlide, { duration: 0.8, opacity: 0, ease: 'power3.inOut' }, 0);
    }, [activeIndex, totalSlides]);

    const goPrev = useCallback(() => {
        goTo(activeIndex - 1);
    }, [activeIndex, goTo]);

    const goNext = useCallback(() => {
        goTo(activeIndex + 1);
    }, [activeIndex, goTo]);

    // ── Auto-advance logic ────────────────────────────
    useEffect(() => {
        // Clear any prior timer
        if (autoTimerRef.current) {
            clearTimeout(autoTimerRef.current);
            autoTimerRef.current = null;
        }

        if (isLastSlide(activeIndex)) return; // Don't auto-advance from last slide

        if (isVideoSlide(activeIndex)) {
            // Video slides: advance when video ends (handled by onEnded callback)
            // Nothing to do here — the onEnded handler calls goNext
        } else {
            // Image slides: advance after 2s
            autoTimerRef.current = setTimeout(() => {
                goTo(activeIndex + 1);
            }, 2000);
        }

        return () => {
            if (autoTimerRef.current) {
                clearTimeout(autoTimerRef.current);
                autoTimerRef.current = null;
            }
        };
    }, [activeIndex, goTo]);

    // Video ended handler
    const handleVideoEnded = useCallback((slideIdx) => {
        if (slideIdx === activeIndex && !isLastSlide(slideIdx)) {
            goTo(slideIdx + 1);
        }
    }, [activeIndex, goTo]);

    // Handle click navigation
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

    // Initialize slide z-indices and play intro video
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

        // Auto-play intro video
        const introVideo = videoRefs.current[0];
        if (introVideo) {
            introVideo.currentTime = 0;
            introVideo.play().catch(() => { });
        }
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

    const activeProject = getProject(activeIndex);

    return (
        <section
            ref={containerRef}
            className="relative w-full h-screen bg-black overflow-hidden"
            style={{ cursor: 'none' }}
            onClick={handleClick}
        >
            {/* ── Slide 0: Intro Video ────────────────── */}
            <div
                ref={(el) => { slidesRef.current[0] = el; }}
                className="absolute inset-0"
                style={{ zIndex: 3, opacity: 1 }}
            >
                <video
                    ref={(el) => { videoRefs.current[0] = el; }}
                    src={INTRO_VIDEO}
                    muted
                    playsInline
                    preload="auto"
                    onEnded={() => handleVideoEnded(0)}
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />
            </div>

            {/* ── Slides 1–N: Project Slides ──────────── */}
            {PROJECTS.map((project, i) => {
                const slideIdx = i + 1; // offset by 1 for intro
                return (
                    <div
                        key={project.id}
                        ref={(el) => { slidesRef.current[slideIdx] = el; }}
                        className="absolute inset-0"
                        style={{ zIndex: 1, opacity: 0 }}
                    >
                        {project.video ? (
                            <video
                                ref={(el) => { videoRefs.current[slideIdx] = el; }}
                                src={project.video}
                                muted
                                playsInline
                                preload="auto"
                                onEnded={() => handleVideoEnded(slideIdx)}
                                className="w-full h-full object-cover"
                            />
                        ) : (
                            <Image
                                src={project.image}
                                alt={project.title}
                                fill
                                className="object-cover"
                                priority={i < 3}
                                sizes="100vw"
                                unoptimized
                            />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />
                    </div>
                );
            })}

            {/* ── Info Overlay (hidden during intro) ──── */}
            {activeProject && (
                <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-end px-6 md:px-10 pb-8 md:pb-10 text-white">

                    {/* Tags — vertical on desktop, horizontal on mobile */}
                    <div className="hidden md:block absolute left-10 bottom-28 -rotate-90 origin-bottom-left text-[11px] uppercase tracking-[0.2em] whitespace-nowrap font-bold opacity-70">
                        {activeProject.tags?.join(', ')}
                    </div>
                    <div className="flex md:hidden gap-3 mb-4 text-[10px] uppercase tracking-widest font-bold opacity-70">
                        {activeProject.tags?.map((tag, idx) => (
                            <span key={idx}>{tag}</span>
                        ))}
                    </div>

                    {/* Bottom Row */}
                    <div className="w-full flex justify-between items-end">
                        <div className="flex gap-4 items-end">
                            {/* Pagination (exclude intro from count) */}
                            <div className="text-[11px] uppercase tracking-[0.2em] mb-2 md:mb-3 font-bold opacity-70">
                                {activeIndex.toString().padStart(2, '0')} / {PROJECTS.length.toString().padStart(2, '0')}
                            </div>
                            {/* Project Title */}
                            <h1 className="text-[11vw] md:text-[7vw] font-bold leading-[0.85] tracking-tighter uppercase m-0">
                                {activeProject.title}
                            </h1>
                        </div>

                        {/* VIEW Badge */}
                        <Link href="/work" className="pointer-events-auto mb-2">
                            <div className="border-2 border-white rounded-full px-5 py-2 md:px-8 md:py-3 flex items-center justify-center group hover:bg-white hover:text-black transition-all duration-300">
                                <span className="text-[12px] md:text-[14px] uppercase tracking-[0.2em] font-bold -rotate-12 inline-block">VIEW</span>
                            </div>
                        </Link>
                    </div>
                </div>
            )}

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
