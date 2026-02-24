'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function FooterImageTrail({ images }) {
    const containerRef = useRef(null);
    const cursorRef = useRef({ x: 0, y: 0 });
    const lastEmitPositions = useRef({ x: 0, y: 0 });
    const imageIndex = useRef(0);
    const zIndexCounter = useRef(1);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const handleMouseMove = (e) => {
            const rect = container.getBoundingClientRect();
            // Store mouse position relative to container
            cursorRef.current = {
                x: e.clientX - rect.left,
                y: e.clientY - rect.top
            };

            // Calculate distance from last emitted image
            const dist = Math.hypot(
                cursorRef.current.x - lastEmitPositions.current.x,
                cursorRef.current.y - lastEmitPositions.current.y
            );

            // Emit a new image every 100px of movement
            if (dist > 100) {
                lastEmitPositions.current = { ...cursorRef.current };
                emitImage();
            }
        };

        const emitImage = () => {
            // Create image element
            const img = document.createElement('img');
            // Cycle through provided images
            img.src = images[imageIndex.current % images.length];
            imageIndex.current++;

            // Base styling for the trail images
            img.className = 'absolute w-48 h-64 object-cover pointer-events-none opacity-0 will-change-transform shadow-2xl rounded-sm';

            // Initial positioning centered on cursor
            gsap.set(img, {
                x: cursorRef.current.x - 96, // half of 192 (w-48)
                y: cursorRef.current.y - 128, // half of 256 (h-64)
                zIndex: zIndexCounter.current++,
                scale: 0.5,
                rotation: gsap.utils.random(-15, 15)
            });

            container.appendChild(img);

            // Animate in and out
            const tl = gsap.timeline({
                onComplete: () => {
                    if (container.contains(img)) {
                        container.removeChild(img);
                    }
                }
            });

            tl.to(img, {
                opacity: 1,
                scale: 1,
                duration: 0.4,
                ease: 'power2.out'
            })
                .to(img, {
                    opacity: 0,
                    scale: 0.8,
                    duration: 0.6,
                    ease: 'power2.in',
                    delay: 0.5
                });
        };

        // We attach mousemove to the whole screen but only track when hovering the text wrapper.
        // Actually, let's attach directly to the container so it only works over the text.
        container.addEventListener('mousemove', handleMouseMove);

        return () => {
            container.removeEventListener('mousemove', handleMouseMove);
        };
    }, [images]);

    return (
        <div ref={containerRef} className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            {/* Images are appended here dynamically */}
        </div>
    );
}
