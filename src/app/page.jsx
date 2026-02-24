'use client';

import HeroSlider from '@/components/HeroSlider';
import Header from '@/components/Header';
import CtaSection from '@/components/CtaSection/CtaSection';
import Footer from '@/components/Footer';

export default function Home() {
    return (
        <main className="relative w-full bg-black text-white">
            {/* Hero Slider Section (full viewport) */}
            <HeroSlider />

            {/* CTA Section with scattered cards animation */}
            <CtaSection />

            {/* FIXED TOP HEADER (z-50, always on top) */}
            <Header />

            {/* Footer below the slider */}
            <Footer />
        </main>
    );
}
