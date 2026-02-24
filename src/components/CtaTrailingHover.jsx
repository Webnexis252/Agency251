'use client';

import { useRef } from 'react';
import gsap from 'gsap';

// A collection of dummy images to randomly pick from
const TRAIL_IMAGES = [
    '/images/1.jpg',
    '/images/2.jpg',
    '/images/3.jpg',
    '/images/4.jpg'
];

export default function CtaTrailingHover() {
    const containerRef = useRef(null);

    // Keep track of the last time we spawned an image to avoid spawning too many too fast
    const lastSpawnTime = useRef(0);

    const handleMouseMove = (e) => {
        // Only spawn an image if it's been at least 100ms since the last one
        const now = performance.now();
        if (now - lastSpawnTime.current < 100) return;
        lastSpawnTime.current = now;

        const container = containerRef.current;
        if (!container) return;

        // Get bounds to calculate reliable coords inside the relatively positioned container
        const rect = container.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        // Create the image element
        const img = document.createElement('img');

        // Pick a random image from the array
        const randomImgSrc = TRAIL_IMAGES[Math.floor(Math.random() * TRAIL_IMAGES.length)];
        img.src = randomImgSrc;

        // Styling to make it absolute, centered on cursor, and invisible by default
        img.style.position = 'absolute';
        img.style.left = `${x}px`;
        img.style.top = `${y}px`;
        img.style.transform = 'translate(-50%, -50%) scale(0.5)';
        img.style.opacity = '0';
        img.style.pointerEvents = 'none';
        img.style.width = '250px'; // Give it a fixed size
        img.style.height = '350px';
        img.style.objectFit = 'cover';
        img.style.borderRadius = '8px';
        img.style.zIndex = '10';

        container.appendChild(img);

        // Random rotation between -15 and 15 degrees
        const randomRotation = (Math.random() - 0.5) * 30;

        // GSAP Animation to scale up, rotate slightly, and fade in instantly
        gsap.to(img, {
            scale: 1,
            rotation: randomRotation,
            opacity: 1,
            duration: 0.4,
            ease: 'power3.out',
            onComplete: () => {
                // Once grown, fade out slowly and unmount
                gsap.to(img, {
                    opacity: 0,
                    scale: 0.8,
                    duration: 1.5,
                    ease: 'power2.out',
                    onComplete: () => {
                        if (container.contains(img)) {
                            container.removeChild(img);
                        }
                    }
                });
            }
        });
    };

    return (
        <section
            ref={containerRef}
            className="relative w-full h-screen bg-black flex items-center justify-center overflow-hidden z-10 cursor-crosshair mt-[20vh]"
            onMouseMove={handleMouseMove}
        >
            <h1 className="text-[10vw] font-bold text-white uppercase tracking-tighter leading-[0.85] text-center mix-blend-difference pointer-events-none z-20">
                Start Your<br />Project Now
            </h1>
        </section>
    );
}
