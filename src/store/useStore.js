import { create } from 'zustand';

export const useStore = create((set) => ({
    scrollVelocity: 0,
    setScrollVelocity: (velocity) => set({ scrollVelocity: velocity }),

    // Track scroll progress purely between 0.0 and 1.0 within the Hero section
    scrollProgress: 0,
    setScrollProgress: (progress) => set({ scrollProgress: progress }),
}));
