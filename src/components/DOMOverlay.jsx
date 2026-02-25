'use client';

import { useStore } from '@/store/useStore';
import { PROJECTS } from '@/data/projects';
import { useEffect, useState } from 'react';

export default function DOMOverlay() {
    const scrollProgress = useStore((state) => state.scrollProgress);
    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const numTransitions = PROJECTS.length - 1;
        // The WebGL slider linearly scales scrollProgress to [0, numTransitions]
        const scaledProgress = scrollProgress * numTransitions;
        // Use Math.round so the text snaps when the image transition crosses the halfway point
        const index = Math.max(0, Math.min(PROJECTS.length - 1, Math.round(scaledProgress)));

        if (index !== activeIndex) {
            setActiveIndex(index);
        }
    }, [scrollProgress, activeIndex]);

    const activeProject = PROJECTS[activeIndex] || PROJECTS[0];

    return (
        <div className="absolute inset-0 z-10 pointer-events-none flex flex-col justify-between px-10 py-8 mix-blend-difference text-white">
            {/* The Header is already in page.jsx. We only need the middle and bottom layers here. */}

            <div className="flex-1 flex items-end pb-24 relative">

                {/* VERTICAL CATEGORY LIST */}
                <div className="absolute left-0 bottom-32 -rotate-90 origin-bottom-left text-[11px] uppercase tracking-[0.2em] transition-all duration-500 ease-out whitespace-nowrap">
                    {activeProject.tags.join(', ')}
                </div>

                {/* BOTTOM TITLE AND PAGINATION */}
                <div className="w-full flex justify-between items-end">
                    <div className="flex gap-6 items-end">
                        <div className="text-[11px] uppercase tracking-[0.2em] mb-3 transition-all duration-300">
                            {(activeIndex + 1).toString().padStart(2, '0')} / {PROJECTS.length.toString().padStart(2, '0')}
                        </div>
                        <h1
                            key={activeProject.id}
                            className="text-6xl md:text-[7vw] font-bold leading-[0.85] tracking-tighter uppercase m-0 animate-fade-in-up"
                        >
                            {activeProject.title}
                        </h1>
                    </div>

                    {/* VIEW BUTTON */}
                    <div className="pointer-events-auto cursor-pointer pb-2 flex items-center gap-2 group">
                        <span className="text-[11px] uppercase tracking-[0.2em] group-hover:opacity-50 transition-opacity">View</span>
                        <div className="relative overflow-hidden w-6 h-6 border border-white rounded-full flex items-center justify-center transition-transform group-hover:bg-white group-hover:text-black">
                            <span className="text-[10px] transform group-hover:translate-x-full transition-transform duration-300">→</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
