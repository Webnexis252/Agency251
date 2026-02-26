'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import gsap from 'gsap';

const NAV_LINKS = [
    { href: '/work', label: 'WORK' },
    { href: '/method', label: 'SERVICES' },
    { href: '/about', label: 'ABOUT' },
    { href: '/contact', label: 'CONTACT' },
];

export default function Header() {
    const [timeIN, setTimeIN] = useState('');
    const [timeUS, setTimeUS] = useState('');
    const [menuOpen, setMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();
            const inOptions = { timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: true };
            let inStr = now.toLocaleTimeString('en-US', inOptions).replace(/^0/, '');
            setTimeIN(inStr);
            const usOptions = { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit', hour12: true };
            let usStr = now.toLocaleTimeString('en-US', usOptions).replace(/^0/, '');
            setTimeUS(usStr);
        };
        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    // Animate fullscreen menu in/out
    useEffect(() => {
        if (menuOpen) {
            gsap.to('#mobile-nav', { x: '0%', duration: 0.6, ease: 'power4.out' });
            gsap.fromTo('#mobile-nav .nav-link', { opacity: 0, y: 40 }, { opacity: 1, y: 0, stagger: 0.08, delay: 0.2, duration: 0.6, ease: 'power3.out' });
        } else {
            gsap.to('#mobile-nav', { x: '100%', duration: 0.5, ease: 'power4.in' });
        }
    }, [menuOpen]);

    // Close menu on route change
    useEffect(() => { setMenuOpen(false); }, [pathname]);

    const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        const handleScroll = () => {
            if (window.scrollY >= window.innerHeight - 80) {
                setIsScrolledPastHero(true);
            } else {
                setIsScrolledPastHero(false);
            }
        };

        window.addEventListener('scroll', handleScroll);
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isHeroSection = mounted && pathname === '/' && !isScrolledPastHero;
    const navTextColor = isHeroSection ? 'text-black' : 'text-white';

    const displayIN = timeIN || '10:30 PM';
    const displayUS = timeUS || '06:00 AM';

    return (
        <>
            <header className={`fixed top-0 left-0 w-full px-6 md:px-12 py-6 md:py-8 z-50 pointer-events-none uppercase font-bold tracking-[0.15em] text-[11px] md:text-[12px] flex justify-between items-start transition-colors duration-300 ${navTextColor}`}>

                {/* Left: Time + Logo (desktop) / Logo only (mobile) */}
                <div className="flex pointer-events-auto">
                    {/* Time — desktop only */}
                    <div className="hidden md:flex w-40 flex-col gap-1 items-start">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-1.5 bg-[#d39a6e] rounded-full animate-pulse shadow-[0_0_8px_rgba(211,154,110,0.8)]" />
                            <span style={{ opacity: timeIN ? 1 : 0 }}>IN {displayIN}</span>
                        </div>
                        <div className="flex items-center gap-3 opacity-50">
                            <div className="w-1.5 h-1.5 rounded-full invisible" />
                            <span style={{ opacity: timeUS ? 1 : 0 }}>US {displayUS}</span>
                        </div>
                    </div>

                    {/* Logo */}
                    <Link href="/" className="hover:opacity-50 transition-opacity whitespace-nowrap md:ml-20">
                        WEBNEXIS&reg;
                    </Link>
                </div>

                {/* Desktop nav */}
                <nav className="hidden md:flex gap-10 pointer-events-auto">
                    {NAV_LINKS.map(({ href, label }) => (
                        <Link key={href} href={href} className="hover:opacity-50 transition-opacity">
                            {label}
                        </Link>
                    ))}
                </nav>

                {/* Mobile MENU button */}
                <button
                    onClick={() => setMenuOpen(true)}
                    className="md:hidden pointer-events-auto text-[11px] font-bold tracking-[0.2em] uppercase"
                    aria-label="Open menu"
                >
                    MENU
                </button>
            </header>

            {/* ── Fullscreen Mobile Navigation Panel ───────────── */}
            <div
                id="mobile-nav"
                className="fixed inset-0 z-[200] bg-black flex flex-col justify-between px-8 py-10 md:hidden"
                style={{ transform: 'translateX(100%)' }}
            >
                {/* Top bar */}
                <div className="flex justify-between items-center">
                    <Link href="/" className="text-white text-[11px] font-bold tracking-[0.2em] uppercase">
                        WEBNEXIS&reg;
                    </Link>
                    <button
                        onClick={() => setMenuOpen(false)}
                        className="text-white text-[11px] font-bold tracking-[0.2em] uppercase"
                        aria-label="Close menu"
                    >
                        CLOSE
                    </button>
                </div>

                {/* Nav Links */}
                <nav className="flex flex-col gap-6">
                    {NAV_LINKS.map(({ href, label }) => (
                        <Link
                            key={href}
                            href={href}
                            className="nav-link text-white text-[14vw] font-bold uppercase tracking-tighter leading-none hover:opacity-40 transition-opacity"
                        >
                            {label}
                        </Link>
                    ))}
                </nav>

                {/* Bottom contact strip */}
                <div className="text-white/50 text-[10px] uppercase tracking-widest">
                    webnexisbuilds@gmail.com
                </div>
            </div>
        </>
    );
}
