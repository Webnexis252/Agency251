import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ContactJourney from '@/components/ContactJourney/ContactJourney';

export const metadata = {
    title: 'Contact | Webnexis',
    description: 'Start a project with the premier digital agency.',
};

export default function ContactPage() {
    return (
        <main className="relative w-full bg-black text-white min-h-screen selection:bg-white selection:text-black">
            <Header />
            <ContactJourney />
            <Footer />
        </main>
    );
}
