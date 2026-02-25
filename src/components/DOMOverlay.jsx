'use client';

import { useStore } from '@/store/useStore';
import { PROJECTS } from '@/data/projects';
import { useEffect, useState } from 'react';
import Link from 'next/link';

export default function DOMOverlay() {
    const scrollProgress = useStore((state) => state.scrollProgress);

    // Calculate activeIndex directly from scrollProgress (derived state)
    // The WebGL slider linearly scales scrollProgress to [0, numTransitions]
    const numTransitions = PROJECTS.length - 1;
    const scaledProgress = scrollProgress * numTransitions;
    // Use Math.round so the text snaps when the image transition crosses the halfway point
    const activeIndex = Math.max(0, Math.min(numTransitions, Math.round(scaledProgress)));

    const activeProject = PROJECTS[activeIndex] || PROJECTS[0];

    return (
        <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between px-10 py-8 mix-blend-difference text-white">
            {/* The Header is already in page.jsx. We only need the middle and bottom layers here. */}

            <div className="flex-1 flex flex-col justify-end pb-8 relative w-full">


                {/* MIDDLE ROW: Tags (Left) and VIEW Pill (Right) */}
                <div className="absolute top-1/2 -translate-y-1/2 w-full flex justify-between items-center pointer-events-none">

                    {/* Left: Stacked Tags (Title Case) */}
                    <div className="flex flex-col gap-1 text-[13px] md:text-sm font-light tracking-wide capitalize opacity-90">
                        {activeProject.tags.map(tag => (
                            <span key={tag}>{tag}</span>
                        ))}
                    </div>

                    {/* Right: Angled View Pill */}
                    <Link href="/work" className="pointer-events-auto border border-white rounded-full px-6 py-2 pb-1.5 md:px-8 md:py-3 -rotate-12 transition-transform hover:scale-105 hover:bg-white hover:text-black flex items-center justify-center transform origin-center translate-x-4 md:-translate-x-8">
                        <span className="font-['Bebas_Neue'] text-4xl md:text-6xl tracking-wide uppercase leading-none mt-1">
                            VIEW
                        </span>
                    </Link>
                </div>


                {/* BOTTOM ROW: Title & Pagination (Left) and Up Arrow (Right) */}
                <div className="w-full flex justify-between items-end border-b border-white/20 pb-4">

                    {/* Left: TULANE UNIVERSITY LIBRARIES /10 */}
                    <div className="flex items-baseline gap-3">
                        <h1
                            key={activeProject.id}
                            className="text-4xl md:text-[6vw] font-bold leading-[0.85] tracking-tighter uppercase m-0 max-w-[80vw]"
                        >
                            {activeProject.title}
                        </h1>
                        <span className="text-[10px] md:text-[12px] opacity-70 tracking-widest font-mono translate-y-[-4px]">
                            /{(activeIndex + 1).toString().padStart(2, '0')}
                        </span>
                    </div>

                    {/* Right: Large UP Arrow */}
                    <div className="hidden md:flex opacity-70 mb-1">
                        {/* Desktop arrow if needed, but the image shows it distinctly on mobile layout */}
                    </div>
                    <div className="opacity-90 flex items-end justify-center pb-2">
                        <svg width="24" height="40" viewBox="0 0 24 40" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="scale-150 transform -translate-y-2">
                            <line x1="12" y1="40" x2="12" y2="2" />
                            <polyline points="4 10 12 2 20 10" />
                        </svg>
                    </div>

                </div>
            </div>
        </div>
    );
}
