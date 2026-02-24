'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Preloader() {
    const containerRef = useRef();
    const textBgRef = useRef();
    const textContainerRef = useRef();
    const wRef = useRef();
    const ebnexiRef = useRef();
    const sRef = useRef();

    useEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                defaults: { ease: 'power3.inOut' },
                onComplete: () => {
                    gsap.set(containerRef.current, { display: 'none' });
                    window.dispatchEvent(new Event('preloaderComplete'));
                }
            });

            // Initial pause to read text
            tl.to({}, { duration: 0.8 });

            // Calculate centering offset
            const wRect = wRef.current.getBoundingClientRect();
            const sRect = sRef.current.getBoundingClientRect();
            const containerRect = textContainerRef.current.getBoundingClientRect();

            const containerCenter = containerRect.left + containerRect.width / 2;
            const wsWidth = wRect.width + sRect.width;

            const targetWLeft = containerCenter - wsWidth / 2;
            const targetSLeft = targetWLeft + wRect.width;

            const wX = targetWLeft - wRect.left;
            const sX = targetSLeft - sRect.left;

            // 1. Clip path text down to just WS
            tl.to(ebnexiRef.current, {
                clipPath: 'inset(0% 100% 0% 0%)',
                duration: 1.2
            }, 'clip');

            // 2. Move W and S together to the center
            tl.to(wRef.current, { x: wX, duration: 1.2 }, 'clip');
            tl.to(sRef.current, { x: sX, duration: 1.2 }, 'clip');

            // 3. Fade out the white background to reveal text as transparent windows
            tl.to(textBgRef.current, {
                opacity: 0,
                duration: 0.8,
                ease: 'power2.inOut'
            }, 'clip+=0.6');

            // 4. Dramatic scale up to reveal canvas underneath
            tl.to(textContainerRef.current, {
                scale: 250, // Massive scale
                duration: 2,
                ease: 'power4.inOut'
            }, 'clip+=0.8');

            // 5. Fade out entire preloader slowly to uncover canvas entirely
            tl.to(containerRef.current, {
                opacity: 0,
                duration: 1,
                ease: 'power2.inOut'
            }, 'clip+=1.6');

        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef} className="fixed inset-0 z-[100] pointer-events-none flex items-center justify-center">
            {/* 
        This white background makes the text appear white initially.
        When it fades out, the black background with mix-blend-multiply
        makes the white text act as a transparent window to the canvas underneath.
      */}
            <div ref={textBgRef} className="absolute inset-0 bg-white" />

            <div className="absolute inset-0 flex items-center justify-center bg-black mix-blend-multiply flex-col">
                <div
                    ref={textContainerRef}
                    className="flex whitespace-nowrap text-white text-[12vw] font-bold tracking-tighter uppercase leading-none"
                >
                    <span ref={wRef} className="inline-block relative">W</span>
                    <span ref={ebnexiRef} className="inline-block relative pr-1" style={{ clipPath: 'inset(0% 0% 0% 0%)' }}>EBNEXI</span>
                    <span ref={sRef} className="inline-block relative">S</span>
                </div>
            </div>
        </div>
    );
}
