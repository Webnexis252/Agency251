import { Open_Sans } from 'next/font/google';
import './globals.css';
import Preloader from '@/components/Preloader';
import ChatBot from '@/components/ChatBot/ChatBot';

const openSans = Open_Sans({ subsets: ['latin'], variable: '--font-open-sans' });

export const metadata = {
    title: 'Webnexis | Branding and Digital Products',
    description: 'Awwwards WebGL Experience',
};

export default function RootLayout({ children }) {
    return (
        <html lang="en" className="dark">
            <body className={`${openSans.variable} font-sans bg-black text-white antialiased selection:bg-white selection:text-black`}>
                <Preloader />
                {children}
                <ChatBot />
            </body>
        </html>
    );
}
