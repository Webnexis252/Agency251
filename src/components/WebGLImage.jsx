'use client';

import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import { shaderMaterial } from '@react-three/drei';
import { extend } from '@react-three/fiber';
import { useStore } from '@/store/useStore';

const CustomShaderMaterial = shaderMaterial(
  {
    uTexture1: new THREE.Texture(),
    uTexture2: new THREE.Texture(),
    uOffset: new THREE.Vector2(0.0, 0.0),
    uProgress: 0.0,
  },
  // Vertex Shader
  `
    uniform vec2 uOffset;
    varying vec2 vUv;

    #define M_PI 3.1415926535897932384626433832795

    vec3 deformationCurve(vec3 position, vec2 uv, vec2 offset) {
      position.x = position.x + (sin(uv.y * M_PI) * offset.x);
      position.y = position.y + (sin(uv.x * M_PI) * offset.y);
      return position;
    }

    void main() {
      vUv = uv;
      vec3 newPosition = deformationCurve(position, uv, uOffset);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
    }
  `,
  // Fragment Shader
  `
    uniform sampler2D uTexture1;
    uniform sampler2D uTexture2;
    uniform float uProgress;
    varying vec2 vUv;

    void main() {
      vec4 t1 = texture2D(uTexture1, vUv);
      vec4 t2 = texture2D(uTexture2, vUv);

      // A simple but elegant lerp transition
      // We can also implement displacement maps here if desired
      vec4 finalTexture = mix(t1, t2, uProgress);
      
      gl_FragColor = finalTexture;
    }
  `
);

extend({ CustomShaderMaterial });

export default function WebGLImage({ textures, scale }) {
  const materialRef = useRef();

  // Globals
  const scrollVelocity = useStore((state) => state.scrollVelocity);
  const scrollProgress = useStore((state) => state.scrollProgress);

  // Smooth lerping values
  const currentOffset = useRef(new THREE.Vector2(0, 0));
  const currentProgress = useRef(0);

  useFrame((state, delta) => {
    if (!materialRef.current) return;

    // --- 1. Velocity Bend ---
    const targetY = scrollVelocity * 0.0005;
    currentOffset.current.y = THREE.MathUtils.lerp(
      currentOffset.current.y,
      targetY,
      0.1
    );
    materialRef.current.uOffset.set(0, currentOffset.current.y);

    // --- 2. Texture Swapping & Transition ---
    // scrollProgress goes from 0 to 1 over the entire hero section.
    // If we have N textures, we have (N-1) transitions.
    const numTextures = textures.length;
    const numTransitions = numTextures - 1;

    // Total progress scaled by number of transitions
    const scaledProgress = scrollProgress * numTransitions;

    // Determine which two textures we are crossfading between
    const startIndex = Math.max(0, Math.floor(scaledProgress));
    // Clamp end index to the last texture to prevent out of bounds
    const endIndex = Math.min(numTextures - 1, startIndex + 1);

    // The fractional part is the uProgress between texture 1 and texture 2
    let fraction = scaledProgress - startIndex;
    // If we are exactly at or past the end, fraction is 0
    if (startIndex >= numTransitions) fraction = 0;

    // Smooth lerp the uniform progress so it feels buttery
    currentProgress.current = THREE.MathUtils.lerp(
      currentProgress.current,
      fraction,
      0.1
    );

    // Apply uniforms
    materialRef.current.uTexture1 = textures[startIndex];
    materialRef.current.uTexture2 = textures[endIndex];
    materialRef.current.uProgress = currentProgress.current;
  });

  return (
    <mesh position={[0, 0, 0]} scale={scale}>
      <planeGeometry args={[1, 1, 32, 32]} />
      <customShaderMaterial
        ref={materialRef}
        transparent={true}
      />
    </mesh>
  );
}
