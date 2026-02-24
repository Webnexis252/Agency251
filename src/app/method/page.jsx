import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MethodJourney from '@/components/MethodJourney/MethodJourney';

export const metadata = {
    title: 'Method | Webnexis',
    description: 'Our approach to building premium digital experiences.',
};

export default function MethodPage() {
    return (
        <main className="relative w-full bg-black text-white min-h-screen selection:bg-white selection:text-black">
            <Header />
            <MethodJourney />
            <Footer />
        </main>
    );
}
