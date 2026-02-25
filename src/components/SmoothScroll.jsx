'use client';

import { useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { useStore } from '@/store/useStore';
import { PROJECTS } from '@/data/projects';

export default function SmoothScroll({ children }) {
  const wrapperRef = useRef(null);
  const setScrollVelocity = useStore((state) => state.setScrollVelocity);
  const setScrollProgress = useStore((state) => state.setScrollProgress);

  useEffect(() => {
    const lenis = new Lenis({
      wrapper: wrapperRef.current,
      content: wrapperRef.current.children[0],
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    lenis.on('scroll', (e) => {
      setScrollVelocity(e.velocity);

      // Calculate progress of the scroll purely within the Hero section.
      // Number of projects dictates how many `vh` the container is.
      const totalHeroVh = PROJECTS.length * 100;
      // We subtract 100vh because that's the viewport height itself
      const maxScroll = window.innerHeight * (PROJECTS.length - 1);

      // Clamp progress between 0 and 1 so it doesn't affect shaders after CTA
      const progress = Math.min(Math.max(e.scroll / maxScroll, 0), 1);
      setScrollProgress(progress);
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, [setScrollProgress, setScrollVelocity]);

  return (
    <div ref={wrapperRef} className="absolute inset-0 overflow-y-auto overflow-x-hidden no-scrollbar">
      <div className="min-h-full">
        {children}
      </div>
    </div>
  );
}
