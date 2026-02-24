import * as THREE from 'three';
import { shaderMaterial } from '@react-three/drei';

export const ImageDistortionMaterial = shaderMaterial(
  {
    uTexture1: new THREE.Texture(),
    uTexture2: new THREE.Texture(),
    uOffset: new THREE.Vector2(0, 0),
    uProgress: 0.0,
    uAlpha: 1.0,
  },
  // VERTEX SHADER: Handles the 3D bending geometry
  `
    uniform vec2 uOffset;
    varying vec2 vUv;
    float M_PI = 3.1415926535897932384626433832795;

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
  // FRAGMENT SHADER: Renders the pixels
  `
    uniform sampler2D uTexture1;
    uniform sampler2D uTexture2;
    uniform float uProgress;
    uniform float uAlpha;
    varying vec2 vUv;

    void main() {
      // Calculate sliding UVs for a vertical ribbon effect
      vec2 uv1 = vec2(vUv.x, vUv.y + uProgress);
      vec2 uv2 = vec2(vUv.x, vUv.y + uProgress - 1.0);

      // Define the boundary between texture 1 and texture 2
      // When uProgress goes from 0 to 1, the boundary moves from top (1.0) to bottom (0.0).
      float isTex2 = step(1.0 - uProgress, vUv.y);

      // Apply a small gap between images (e.g. 0.05 uniform size)
      float gapStart = 1.0 - uProgress - 0.05;
      float gapEnd = 1.0 - uProgress + 0.05;
      float inGap = smoothstep(gapStart, 1.0 - uProgress, vUv.y) - smoothstep(1.0 - uProgress, gapEnd, vUv.y);
      // Wait, let's keep it tight without a gap for maximum fluidity, just like Mubien's infinite distortion plane.

      vec4 color1 = texture2D(uTexture1, uv1);
      vec4 color2 = texture2D(uTexture2, uv2);

      vec4 finalColor = mix(color1, color2, isTex2);
      
      gl_FragColor = vec4(finalColor.rgb, finalColor.a * uAlpha);
    }
  `
);
