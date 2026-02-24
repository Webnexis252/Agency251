import Header from '@/components/Header';
import Footer from '@/components/Footer';
import AboutJourney from '@/components/AboutJourney/AboutJourney';

export const metadata = {
    title: 'About | Webnexis',
    description: 'Learn about the minds and methods behind Webnexis.',
};

export default function AboutPage() {
    return (
        <main className="relative w-full bg-black text-white min-h-screen selection:bg-white selection:text-black">
            <Header />
            <AboutJourney />
            <Footer />
        </main>
    );
}
