'use client';

import { PROJECTS, IMAGES } from '@/data/projects';
import FooterImageTrail from './FooterImageTrail';

export default function Footer() {
    return (
        <footer className="w-full bg-black text-white px-10 pt-32 pb-10 relative z-20 flex flex-col items-center overflow-hidden">

            {/* LARGE CENTERED HEADING WITH TRAIL */}
            <div className="flex flex-col items-center justify-center text-center mb-32 relative group cursor-pointer pointer-events-auto w-full py-20">
                <FooterImageTrail images={IMAGES} />

                <h2 className="text-[12vw] font-bold leading-[0.85] tracking-tighter uppercase m-0 hover:opacity-80 transition-opacity relative z-10">
                    Webnexis
                </h2>
                <div className="text-[11px] uppercase tracking-[0.2em] mt-4 relative z-10">
                    Branding and Digital Products
                </div>
            </div>

            {/* TWO-COLUMN LAYOUT AT BOTTOM */}
            <div className="w-full grid grid-cols-1 md:grid-cols-12 gap-10 border-t border-white/20 pt-10 pointer-events-auto text-[11px] uppercase tracking-[0.2em]">
                {/* Column 1: Info */}
                <div className="col-span-1 md:col-span-8 flex flex-col justify-between">
                    <div className="mb-10 max-w-sm leading-[1.6]">
                        We partner with ambitious brands to define their strategy, identity, and digital experience.
                    </div>
                    <div className="flex gap-12 font-bold tracking-[0.2em]">
                        <span>© {new Date().getFullYear()} WEBNEXIS</span>
                        <a href="#" className="hover:opacity-50 transition-opacity">Privacy Policy</a>
                    </div>
                </div>

                {/* Column 2: Social/Contact */}
                <div className="col-span-1 md:col-span-4 flex flex-col justify-between">
                    <div className="flex justify-between mb-10 w-full">
                        <div className="flex flex-col gap-2">
                            <div className="text-white/50 mb-2">Social</div>
                            <a href="#" className="hover:opacity-50 transition-opacity">Instagram</a>
                            <a href="#" className="hover:opacity-50 transition-opacity">Twitter</a>
                            <a href="#" className="hover:opacity-50 transition-opacity">LinkedIn</a>
                            <a href="#" className="hover:opacity-50 transition-opacity">Behance</a>
                        </div>
                        <div className="flex flex-col gap-2 text-right">
                            <div className="text-white/50 mb-2">Contact</div>
                            <a href="#" className="hover:opacity-50 transition-opacity">New Business</a>
                            <a href="#" className="hover:opacity-50 transition-opacity">Careers</a>
                        </div>
                    </div>
                </div>
            </div>

        </footer>
    );
}
