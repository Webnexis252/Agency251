'use client';

import { useState, useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function ChatBot() {
    const [isOpen, setIsOpen] = useState(false);
    const [isVisible, setIsVisible] = useState(false);
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Hi! I\'m your Webnexis assistant. I can help you book a Google Meet with our team. What can I help you with today?' }
    ]);
    const [input, setInput] = useState('');
    const [isTyping, setIsTyping] = useState(false);

    const panelRef = useRef(null);
    const chatEndRef = useRef(null);

    // Wait for preloader to finish
    useEffect(() => {
        const handlePreloader = () => setIsVisible(true);
        window.addEventListener('preloaderComplete', handlePreloader);

        // Fallback timer (preloader takes ~3.6s total)
        const fallbackTimer = setTimeout(() => setIsVisible(true), 4000);

        return () => {
            window.removeEventListener('preloaderComplete', handlePreloader);
            clearTimeout(fallbackTimer);
        };
    }, []);

    // Auto-scroll to bottom
    useEffect(() => {
        chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages, isTyping]);

    // Animate panel open/close
    useEffect(() => {
        if (isOpen) {
            gsap.fromTo(panelRef.current,
                { opacity: 0, y: 50, scale: 0.9, pointerEvents: 'none' },
                { opacity: 1, y: 0, scale: 1, pointerEvents: 'auto', duration: 0.5, ease: 'power4.out' }
            );
        } else {
            gsap.to(panelRef.current, { opacity: 0, y: 50, scale: 0.9, pointerEvents: 'none', duration: 0.4, ease: 'power4.in' });
        }
    }, [isOpen]);

    const handleSend = async () => {
        if (!input.trim()) return;

        const userMsg = { role: 'user', content: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        try {
            const response = await fetch('/api/chat', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ message: input, history: messages }),
            });
            const data = await response.json();

            if (data.reply) {
                // Detect booking tag
                if (data.reply.includes('[BOOKING_CONFIRMED]')) {
                    const parts = data.reply.split('[BOOKING_CONFIRMED]');
                    const cleanReply = parts[0].trim();
                    const bookingDataStr = parts[1].trim();

                    setMessages(prev => [...prev, { role: 'assistant', content: cleanReply }]);

                    try {
                        const bookingData = JSON.parse(bookingDataStr);
                        // Trigger actual booking notification
                        fetch('/api/book', {
                            method: 'POST',
                            headers: { 'Content-Type': 'application/json' },
                            body: JSON.stringify(bookingData),
                        });
                    } catch (e) {
                        console.error("Failed to parse booking data", e);
                    }
                } else {
                    setMessages(prev => [...prev, { role: 'assistant', content: data.reply }]);
                }
            } else {
                setMessages(prev => [...prev, { role: 'assistant', content: "Sorry, I'm having trouble connecting right now. Please try again later." }]);
            }
        } catch (error) {
            setMessages(prev => [...prev, { role: 'assistant', content: "Something went wrong. Please check your connection." }]);
        } finally {
            setIsTyping(false);
        }
    };

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end">

            {/* Chat Panel */}
            <div
                ref={panelRef}
                className="w-[350px] md:w-[400px] h-[500px] bg-black/90 border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col mb-4 pointer-events-none backdrop-blur-xl"
                style={{ opacity: 0 }}
            >
                {/* Header */}
                <div className="px-6 py-4 bg-white/5 border-b border-white/10 flex justify-between items-center">
                    <div>
                        <h3 className="text-white font-bold text-sm tracking-widest uppercase">Webnexis AI</h3>
                        <div className="flex items-center gap-1.5 mt-0.5">
                            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                            <span className="text-white/40 text-[10px] uppercase font-medium">Assistant</span>
                        </div>
                    </div>
                    <button
                        onClick={() => setIsOpen(false)}
                        className="text-white/40 hover:text-white transition-colors"
                    >
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-hide">
                    {messages.map((msg, idx) => (
                        <div
                            key={idx}
                            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm leading-relaxed ${msg.role === 'user'
                                ? 'bg-white text-black font-medium'
                                : 'bg-white/5 text-white/90 border border-white/5'
                                }`}>
                                {msg.content}
                            </div>
                        </div>
                    ))}
                    {isTyping && (
                        <div className="flex justify-start">
                            <div className="bg-white/5 px-4 py-3 rounded-2xl border border-white/5 flex gap-1 items-center">
                                <span className="w-1 h-1 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                                <span className="w-1 h-1 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                                <span className="w-1 h-1 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                            </div>
                        </div>
                    )}
                    <div ref={chatEndRef} />
                </div>

                {/* Input Area */}
                <div className="p-4 bg-white/5 border-t border-white/10 flex gap-2">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Type a message..."
                        className="flex-1 bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-white/30 transition-all placeholder:text-white/20"
                    />
                    <button
                        onClick={handleSend}
                        disabled={!input.trim() || isTyping}
                        className="w-10 h-10 bg-white rounded-xl flex items-center justify-center hover:bg-white/80 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
                    </button>
                </div>
            </div>

            {/* Floating Trigger Button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-14 h-14 bg-white shadow-2xl rounded-full flex items-center justify-center group hover:scale-105 transition-all duration-300 active:scale-95 relative"
            >
                {/* Pulsing rings when closed */}
                {!isOpen && (
                    <>
                        <div className="absolute inset-0 bg-white rounded-full animate-ping opacity-20 group-hover:opacity-40" />
                        <div className="absolute inset-0 bg-white rounded-full animate-pulse opacity-10 group-hover:opacity-20" />
                    </>
                )}

                {/* Icon Switch */}
                {isOpen ? (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                ) : (
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="black" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>
                )}
            </button>

        </div>
    );
}
