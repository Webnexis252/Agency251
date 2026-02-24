import Header from '@/components/Header';
import Footer from '@/components/Footer';
import WorkShowcase from '@/components/WorkShowcase/WorkShowcase';
import SmoothScroll from '@/components/SmoothScroll';

export const metadata = {
    title: 'Work | Webnexis',
    description: 'A selection of our premium digital and branding projects.',
};

export default function WorkPage() {
    return (
        <main className="relative w-full bg-black text-white min-h-screen selection:bg-white selection:text-black">
            <Header />
            <WorkShowcase />
            <Footer />
        </main>
    );
}
