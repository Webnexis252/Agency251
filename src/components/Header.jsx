'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function Header() {
    const [timeES, setTimeES] = useState('');
    const [timeUS, setTimeUS] = useState('');

    useEffect(() => {
        const updateTime = () => {
            const now = new Date();

            // Spain time (Europe/Madrid)
            const esOptions = { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit', hour12: true };
            let esStr = now.toLocaleTimeString('en-US', esOptions);
            esStr = esStr.replace(/^0/, ''); // remove leading zero
            setTimeES(esStr);

            // US time (America/New_York)
            const usOptions = { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit', hour12: true };
            let usStr = now.toLocaleTimeString('en-US', usOptions);
            usStr = usStr.replace(/^0/, '');
            setTimeUS(usStr);
        };

        updateTime();
        const interval = setInterval(updateTime, 1000);
        return () => clearInterval(interval);
    }, []);

    // Provide placeholder times to prevent hydration mismatch before JS loads
    const displayES = timeES || "12:00 PM";
    const displayUS = timeUS || "06:00 AM";

    return (
        <header className="fixed top-0 left-0 w-full px-8 md:px-12 py-8 z-50 pointer-events-none mix-blend-difference uppercase text-white font-bold tracking-[0.12em] text-[10px] flex justify-between items-start">

            {/* Left Box: Time + Logo */}
            <div className="flex w-[45%] md:w-[40%]">

                {/* Time Display */}
                <div className="hidden md:flex w-[45%] flex-col gap-1 items-start">
                    <div className="flex items-center gap-3">
                        <div className="w-1.5 h-1.5 bg-[#d39a6e] rounded-full animate-pulse shadow-[0_0_8px_rgba(211,154,110,0.8)]"></div>
                        <span className="whitespace-nowrap opacity-90 transition-opacity duration-300 pointer-events-auto" style={{ opacity: timeES ? 1 : 0 }}>
                            ES {displayES}
                        </span>
                    </div>
                    <div className="flex items-center gap-3 text-white/50">
                        {/* Invisible dot for alignment */}
                        <div className="w-1.5 h-1.5 rounded-full invisible"></div>
                        <span className="whitespace-nowrap transition-opacity duration-300 pointer-events-auto" style={{ opacity: timeUS ? 1 : 0 }}>
                            US {displayUS}
                        </span>
                    </div>
                </div>

                {/* Logo text */}
                <div className="w-full md:w-[55%] pointer-events-auto">
                    <Link href="/" className="hover:opacity-50 transition-opacity block whitespace-nowrap">
                        WEBNEXIS&reg;
                    </Link>
                </div>

            </div>

            {/* Right Box: Navigation Links */}
            <nav className="hidden md:flex w-[50%] justify-between pointer-events-auto">
                <Link href="/work" className="hover:opacity-50 transition-opacity">WORK</Link>
                <Link href="/method" className="hover:opacity-50 transition-opacity">METHOD</Link>
                <Link href="/about" className="hover:opacity-50 transition-opacity">ABOUT</Link>
                <Link href="/contact" className="hover:opacity-50 transition-opacity">CONTACT</Link>
            </nav>

            {/* Mobile Menu Button */}
            <div className="pointer-events-auto md:hidden flex items-center gap-3 cursor-pointer">
                <span>Menu</span>
                <div className="w-8 h-8 rounded-full border border-white flex flex-col justify-center items-center gap-1">
                    <div className="w-3 h-[1px] bg-white"></div>
                    <div className="w-3 h-[1px] bg-white"></div>
                </div>
            </div>

        </header>
    );
}
