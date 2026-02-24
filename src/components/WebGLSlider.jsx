'use client';

import { Canvas } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { Suspense } from 'react';
import WebGLImage from './WebGLImage';
import { useWindowSize } from 'react-use';
import { IMAGES } from '@/data/projects';

function Scene() {
    const textures = useTexture(IMAGES);
    const { width } = useWindowSize();

    // Responsive sizing for the plane
    const planeWidth = width > 768 ? 40 : 80;
    const planeHeight = planeWidth * 1.5; // Aspect ratio

    return (
        <WebGLImage
            textures={textures}
            scale={[planeWidth, planeHeight, 1]}
        />
    );
}

export default function WebGLSlider() {
    return (
        <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
            <Canvas
                orthographic
                camera={{ position: [0, 0, 500], zoom: 10 }}
                dpr={[1, 2]}
            >
                <Suspense fallback={null}>
                    <Scene />
                </Suspense>
            </Canvas>
        </div>
    );
}
