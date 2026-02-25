'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export default function ContactJourney() {
    const containerRef = useRef(null);
    const heroTitleRef = useRef(null);
    const infoBlocksRef = useRef(null);
    const formRef = useRef(null);
    const cursorRef = useRef(null);

    const [cursorState, setCursorState] = useState('default');

    const [formState, setFormState] = useState({
        name: '',
        email: '',
        company: '',
        budget: '',
        message: ''
    });
    const [formStatus, setFormStatus] = useState('idle'); // idle | loading | success | error
    const [errorMsg, setErrorMsg] = useState('');

    const handleChange = (e) => {
        setFormState({ ...formState, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setFormStatus('loading');
        setErrorMsg('');
        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formState),
            });
            const data = await res.json();
            if (res.ok) {
                setFormStatus('success');
                setFormState({ name: '', email: '', company: '', budget: '', message: '' });
            } else {
                setFormStatus('error');
                setErrorMsg(data.error || 'Something went wrong. Please try again.');
            }
        } catch (err) {
            setFormStatus('error');
            setErrorMsg('Network error. Please try again.');
        }
    };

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

        // 2. Initial Page Load Animation
        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

        // Massive heading reveal that scales down slightly
        tl.fromTo(
            heroTitleRef.current,
            { opacity: 0, y: 150, scale: 1.1 },
            { opacity: 1, y: 0, scale: 1, duration: 2, delay: 0.2 }
        );

        // Info blocks stagger fade up
        tl.fromTo(
            infoBlocksRef.current.children,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 1, stagger: 0.2 },
            '-=1.2' // Start slightly before the title finishes
        );

        // Form fields stagger fade up
        tl.fromTo(
            formRef.current.children,
            { opacity: 0, y: 30 },
            { opacity: 1, y: 0, duration: 0.8, stagger: 0.1 },
            '-=0.8'
        );

        // 3. Custom GSAP Cursor & 3D Text Parallax Setup
        const xToCursor = gsap.quickTo(cursorRef.current, "x", { duration: 0.2, ease: "power3" });
        const yToCursor = gsap.quickTo(cursorRef.current, "y", { duration: 0.2, ease: "power3" });

        // Text parallax quickTo
        const xToText = gsap.quickTo(heroTitleRef.current, "x", { duration: 0.5, ease: "power3.out" });
        const yToText = gsap.quickTo(heroTitleRef.current, "y", { duration: 0.5, ease: "power3.out" });
        const rotateXToText = gsap.quickTo(heroTitleRef.current, "rotateX", { duration: 0.5, ease: "power3.out" });
        const rotateYToText = gsap.quickTo(heroTitleRef.current, "rotateY", { duration: 0.5, ease: "power3.out" });

        const handlePointerMove = (e) => {
            // Update Cursor
            xToCursor(e.clientX);
            yToCursor(e.clientY);

            // Update Text Parallax (Calculate offsets from screen center)
            const xOffset = (e.clientX / window.innerWidth - 0.5) * 2; // -1 to 1
            const yOffset = (e.clientY / window.innerHeight - 0.5) * 2; // -1 to 1

            xToText(xOffset * 30); // Max X translation: 30px
            yToText(yOffset * 30); // Max Y translation: 30px
            rotateXToText(yOffset * -10); // Max rotation: -10deg
            rotateYToText(xOffset * 10);  // Max rotation: 10deg
        };

        window.addEventListener('mousemove', handlePointerMove);

        // 4. Magnetic Elements Setup
        const magneticElements = document.querySelectorAll('.magnetic');

        magneticElements.forEach((el) => {
            el.addEventListener('mousemove', (e) => {
                const rect = el.getBoundingClientRect();
                const h = rect.width / 2;

                // Calculate distance from center of element to mouse
                const x = e.clientX - rect.left - h;
                const y = e.clientY - rect.top - (rect.height / 2);

                // Pull the element towards the mouse (0.3 is the pull strength)
                gsap.to(el, {
                    x: x * 0.3,
                    y: y * 0.3,
                    duration: 0.4,
                    ease: 'power2.out'
                });
            });

            // Snap back on leave
            el.addEventListener('mouseleave', () => {
                gsap.to(el, {
                    x: 0,
                    y: 0,
                    duration: 0.7,
                    ease: 'elastic.out(1, 0.3)' // Bouncy return
                });
            });
        });

        return () => {
            ScrollTrigger.getAll().forEach((t) => t.kill());
            gsap.ticker.remove((time) => lenis.raf(time * 1000));
            lenis.destroy();
            window.removeEventListener('mousemove', handlePointerMove);
        };
    }, []);

    // Cursor variants based on state
    const cursorVariants = {
        default: "w-4 h-4 bg-white",
        hover: "w-16 h-16 bg-white mix-blend-difference" // Expanding hollow/blended cursor on hover
    };

    return (
        <section ref={containerRef} className="relative w-full min-h-screen bg-black overflow-hidden pt-40 pb-40 cursor-none perspective-1000">

            {/* Custom Cursor Element */}
            <div
                ref={cursorRef}
                className={`fixed top-0 left-0 rounded-full pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 transition-all duration-300 ease-out ${cursorVariants[cursorState]}`}
            />

            <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row gap-20">
                {/* Left: Info */}
                <div className="w-full md:w-1/2 flex flex-col">
                    <h1
                        ref={heroTitleRef}
                        className="text-[14vw] md:text-[10vw] font-bold leading-[0.85] tracking-tighter uppercase m-0 opacity-90 mb-16 will-change-transform"
                    >
                        LET'S TALK
                    </h1>

                    <div ref={infoBlocksRef} className="flex flex-col gap-12 mt-auto">
                        {/* Office */}
                        <div className="flex flex-col gap-2">
                            <div className="text-[11px] uppercase tracking-[0.2em] font-bold opacity-50 mb-2">Office</div>
                            <p className="text-lg font-light leading-relaxed max-w-xs text-white/80">
                                420 High Street, Horizon Tower<br />
                                Silicon Oasis, DXB 10001
                            </p>
                        </div>

                        {/* Direct Contact */}
                        <div className="flex flex-col gap-2">
                            <div className="text-[11px] uppercase tracking-[0.2em] font-bold opacity-50 mb-2">Direct</div>
                            <a
                                href="mailto:webnexisbuilds@gmail.com"
                                className="magnetic text-xl md:text-2xl font-bold uppercase tracking-tighter hover:text-white/50 transition-colors w-fit inline-block"
                                onMouseEnter={() => setCursorState('hover')}
                                onMouseLeave={() => setCursorState('default')}
                            >
                                webnexisbuilds@gmail.com
                            </a>
                            <a
                                href="tel:+917761865075"
                                className="magnetic text-xl md:text-2xl font-bold uppercase tracking-tighter hover:text-white/50 transition-colors w-fit inline-block"
                                onMouseEnter={() => setCursorState('hover')}
                                onMouseLeave={() => setCursorState('default')}
                            >
                                +91 77618 65075
                            </a>
                            <a
                                href="tel:+919560967377"
                                className="magnetic text-xl md:text-2xl font-bold uppercase tracking-tighter hover:text-white/50 transition-colors w-fit inline-block"
                                onMouseEnter={() => setCursorState('hover')}
                                onMouseLeave={() => setCursorState('default')}
                            >
                                +91 95609 67377
                            </a>
                        </div>

                        {/* Socials */}
                        <div className="flex flex-col gap-4">
                            <div className="text-[11px] uppercase tracking-[0.2em] font-bold opacity-50 mb-2">Follow</div>
                            <div className="flex gap-8">
                                <a
                                    href="#"
                                    className="magnetic hover:opacity-50 transition-opacity font-bold tracking-widest text-sm uppercase inline-block"
                                    onMouseEnter={() => setCursorState('hover')}
                                    onMouseLeave={() => setCursorState('default')}
                                >Instagram</a>
                                <a
                                    href="#"
                                    className="magnetic hover:opacity-50 transition-opacity font-bold tracking-widest text-sm uppercase inline-block"
                                    onMouseEnter={() => setCursorState('hover')}
                                    onMouseLeave={() => setCursorState('default')}
                                >LinkedIn</a>
                                <a
                                    href="#"
                                    className="magnetic hover:opacity-50 transition-opacity font-bold tracking-widest text-sm uppercase inline-block"
                                    onMouseEnter={() => setCursorState('hover')}
                                    onMouseLeave={() => setCursorState('default')}
                                >Twitter</a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right: Form */}
                <div className="w-full md:w-1/2 md:pl-12 lg:pl-24 pt-12 md:pt-0">
                    <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-16 w-full max-w-xl cursor-none">

                        {/* Name Input */}
                        <div className="relative group">
                            <input
                                type="text"
                                name="name"
                                id="name"
                                value={formState.name}
                                onChange={handleChange}
                                required
                                onMouseEnter={() => setCursorState('hover')}
                                onMouseLeave={() => setCursorState('default')}
                                className="w-full bg-transparent border-b border-white/20 pb-4 text-xl md:text-2xl font-light focus:outline-none focus:border-white transition-colors peer cursor-none"
                                placeholder=" "
                            />
                            <label
                                htmlFor="name"
                                className="absolute left-0 top-0 text-white/50 text-xl md:text-2xl font-light transition-all peer-focus:-top-6 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-widest peer-focus:font-bold peer-focus:text-white peer-valid:-top-6 peer-valid:text-xs peer-valid:uppercase peer-valid:tracking-widest peer-valid:font-bold peer-valid:text-white pointer-events-none"
                            >
                                What's your name?
                            </label>
                        </div>

                        {/* Email Input */}
                        <div className="relative group">
                            <input
                                type="email"
                                name="email"
                                id="email"
                                value={formState.email}
                                onChange={handleChange}
                                required
                                onMouseEnter={() => setCursorState('hover')}
                                onMouseLeave={() => setCursorState('default')}
                                className="w-full bg-transparent border-b border-white/20 pb-4 text-xl md:text-2xl font-light focus:outline-none focus:border-white transition-colors peer cursor-none"
                                placeholder=" "
                            />
                            <label
                                htmlFor="email"
                                className="absolute left-0 top-0 text-white/50 text-xl md:text-2xl font-light transition-all peer-focus:-top-6 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-widest peer-focus:font-bold peer-focus:text-white peer-valid:-top-6 peer-valid:text-xs peer-valid:uppercase peer-valid:tracking-widest peer-valid:font-bold peer-valid:text-white pointer-events-none"
                            >
                                Your Email
                            </label>
                        </div>

                        {/* Company & Budget Row */}
                        <div className="flex flex-col md:flex-row gap-16 md:gap-8">
                            {/* Company */}
                            <div className="relative group w-full">
                                <input
                                    type="text"
                                    name="company"
                                    id="company"
                                    value={formState.company}
                                    onChange={handleChange}
                                    onMouseEnter={() => setCursorState('hover')}
                                    onMouseLeave={() => setCursorState('default')}
                                    className="w-full bg-transparent border-b border-white/20 pb-4 text-xl md:text-2xl font-light focus:outline-none focus:border-white transition-colors peer cursor-none"
                                    placeholder=" "
                                />
                                <label
                                    htmlFor="company"
                                    className="absolute left-0 top-0 text-white/50 text-xl md:text-2xl font-light transition-all peer-focus:-top-6 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-widest peer-focus:font-bold peer-focus:text-white peer-valid:-top-6 peer-valid:text-xs peer-valid:uppercase peer-valid:tracking-widest peer-valid:font-bold peer-valid:text-white pointer-events-none"
                                >
                                    Company / Brand
                                </label>
                            </div>

                            {/* Budget */}
                            <div className="relative group w-full">
                                <input
                                    type="text"
                                    name="budget"
                                    id="budget"
                                    value={formState.budget}
                                    onChange={handleChange}
                                    onMouseEnter={() => setCursorState('hover')}
                                    onMouseLeave={() => setCursorState('default')}
                                    className="w-full bg-transparent border-b border-white/20 pb-4 text-xl md:text-2xl font-light focus:outline-none focus:border-white transition-colors peer cursor-none"
                                    placeholder=" "
                                />
                                <label
                                    htmlFor="budget"
                                    className="absolute left-0 top-0 text-white/50 text-xl md:text-2xl font-light transition-all peer-focus:-top-6 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-widest peer-focus:font-bold peer-focus:text-white peer-valid:-top-6 peer-valid:text-xs peer-valid:uppercase peer-valid:tracking-widest peer-valid:font-bold peer-valid:text-white pointer-events-none"
                                >
                                    Budget Range
                                </label>
                            </div>
                        </div>

                        {/* Message Textarea */}
                        <div className="relative group mt-4">
                            <textarea
                                name="message"
                                id="message"
                                value={formState.message}
                                onChange={handleChange}
                                required
                                rows={4}
                                onMouseEnter={() => setCursorState('hover')}
                                onMouseLeave={() => setCursorState('default')}
                                className="w-full bg-transparent border-b border-white/20 pb-4 text-xl md:text-2xl font-light focus:outline-none focus:border-white transition-colors peer resize-none cursor-none"
                                placeholder=" "
                            />
                            <label
                                htmlFor="message"
                                className="absolute left-0 top-0 text-white/50 text-xl md:text-2xl font-light transition-all peer-focus:-top-6 peer-focus:text-xs peer-focus:uppercase peer-focus:tracking-widest peer-focus:font-bold peer-focus:text-white peer-valid:-top-6 peer-valid:text-xs peer-valid:uppercase peer-valid:tracking-widest peer-valid:font-bold peer-valid:text-white pointer-events-none"
                            >
                                Tell us about your project
                            </label>
                        </div>

                        {/* Submit Button */}
                        <div className="magnetic inline-block w-fit">
                            {formStatus === 'success' ? (
                                <div className="text-white/70 text-sm uppercase tracking-widest font-bold mt-8">
                                    ✓ Inquiry sent! We&apos;ll be in touch shortly.
                                </div>
                            ) : (
                                <button
                                    type="submit"
                                    disabled={formStatus === 'loading'}
                                    onMouseEnter={() => setCursorState('hover')}
                                    onMouseLeave={() => setCursorState('default')}
                                    className="mt-8 group relative flex items-center gap-4 w-fit overflow-hidden cursor-none disabled:opacity-50"
                                >
                                    <span className="text-sm uppercase tracking-[0.2em] font-bold z-10 transition-transform duration-500 group-hover:-translate-x-2">
                                        {formStatus === 'loading' ? 'Sending...' : 'Send Inquiry'}
                                    </span>
                                    <div className="w-12 h-[1px] bg-white transition-all duration-500 group-hover:w-24 group-hover:-translate-x-2"></div>
                                    <div className="absolute inset-0 bg-white scale-x-0 origin-left transition-transform duration-500 ease-out group-hover:scale-x-100 z-0 opacity-10 blur-md"></div>
                                </button>
                            )}
                            {formStatus === 'error' && (
                                <p className="text-red-400 text-xs mt-3 uppercase tracking-widest">{errorMsg}</p>
                            )}
                        </div>

                    </form>
                </div>
            </div>
        </section>
    );
}
