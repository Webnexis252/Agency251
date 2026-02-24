'use client';

import { Canvas, useFrame, useThree, extend } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { Suspense, useRef } from 'react';
import * as THREE from 'three';
import { ImageDistortionMaterial } from './ImageDistortionMaterial';
import { useStore } from '@/store/useStore';
import { IMAGES } from '@/data/projects';

// Register custom shader material to the R3F catalog
extend({ ImageDistortionMaterial });

function WebGLImage() {
    // Load all high-res project images
    const textures = useTexture(IMAGES);

    // Get viewport dimensions to calculate 60% relative sizing
    const { viewport } = useThree();

    // Cover the entire viewport
    const planeWidth = viewport.width;
    const planeHeight = viewport.height;

    // Ref to the custom material for uniform updates
    const materialRef = useRef();

    // Global Zustand state
    const scrollVelocity = useStore((state) => state.scrollVelocity);
    const scrollProgress = useStore((state) => state.scrollProgress);

    // Smooth lerping variables
    const currentOffset = useRef(new THREE.Vector2(0, 0));
    const currentProgress = useRef(0);

    useFrame((state, delta) => {
        if (!materialRef.current) return;

        // 1. Velocity Bend (Mapping Lenis velocity to shader uniform)
        // Adjust the multiplier to make the bend more or less aggressive
        const targetY = scrollVelocity * 0.0005;
        currentOffset.current.y = THREE.MathUtils.lerp(
            currentOffset.current.y,
            targetY,
            0.1
        );
        materialRef.current.uOffset.set(0, currentOffset.current.y);

        // 2. Texture Transition Syncing
        const numTextures = textures.length;
        const numTransitions = numTextures - 1;

        // Scale 0-1 progress across total number of transitions
        const scaledProgress = scrollProgress * numTransitions;

        // Define which textures are active
        const startIndex = Math.max(0, Math.floor(scaledProgress));
        const endIndex = Math.min(numTextures - 1, startIndex + 1);

        // Progress between the current two textures
        let fraction = scaledProgress - startIndex;
        if (startIndex >= numTransitions) fraction = 0;

        // Smoothly interpolate the progress uniform
        currentProgress.current = THREE.MathUtils.lerp(
            currentProgress.current,
            fraction,
            0.1
        );

        // Apply uniforms cleanly
        if (materialRef.current.uniforms) {
            materialRef.current.uniforms.uTexture1.value = textures[startIndex];
            materialRef.current.uniforms.uTexture2.value = textures[endIndex];
            materialRef.current.uniforms.uProgress.value = currentProgress.current;
        } else {
            // Fallback if uniforms object isn't immediately attached
            materialRef.current.uTexture1 = textures[startIndex];
            materialRef.current.uTexture2 = textures[endIndex];
            materialRef.current.uProgress = currentProgress.current;
        }
    });

    return (
        <mesh position={[0, 0, 0]}>
            {/*
        A highly subdivided plane geometry is crucial for smooth WebGL vertex distortion later.
        We are using 32 width/height segments so there are plenty of vertices to bend.
      */}
            <planeGeometry args={[planeWidth, planeHeight, 32, 32]} />
            <imageDistortionMaterial
                ref={materialRef}
                transparent={true}
            />
        </mesh>
    );
}

export default function WebGLHeroCanvas() {
    return (
        <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
            <Canvas
                orthographic
                camera={{ position: [0, 0, 500], zoom: 100 }}
                dpr={[1, 2]} // Support high-resolution displays
            >
                <Suspense fallback={null}>
                    <WebGLImage />
                </Suspense>
            </Canvas>
        </div>
    );
}
