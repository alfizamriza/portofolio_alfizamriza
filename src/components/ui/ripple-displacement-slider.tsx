"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { OrthographicCamera } from "@react-three/drei";
import * as THREE from "three";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { cn } from "@/lib/utils";

export interface RippleSlide {
  title: string;
  description: string;
  image: string;
}

export interface RippleDisplacementSliderProps {
  slides: RippleSlide[];
  className?: string;
}

interface SceneProps {
  slides: RippleSlide[];
  activeIndex: number;
  prevIndex: number;
  progressRef: React.MutableRefObject<number>;
  isAnimating: boolean;
  setIsAnimating: (animating: boolean) => void;
}

function RippleScene({
  slides,
  activeIndex,
  prevIndex,
  progressRef,
  isAnimating,
  setIsAnimating,
}: SceneProps) {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const { size } = useThree();

  // Preload all textures
  const textures = useLoader(
    THREE.TextureLoader,
    slides.map((s) => s.image)
  );

  const prevTexture = textures[prevIndex];
  const activeTexture = textures[activeIndex];

  // Optimize filter modes
  useEffect(() => {
    textures.forEach((tex) => {
      if (tex) {
        tex.minFilter = THREE.LinearFilter;
        tex.generateMipmaps = false;
      }
    });
  }, [textures]);

  // Bind animation progress uniform on each frame
  useFrame(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.uProgress.value = progressRef.current;
    }
  });

  const prevSize = prevTexture?.image
    ? [prevTexture.image.width, prevTexture.image.height]
    : [1, 1];
  const activeSize = activeTexture?.image
    ? [activeTexture.image.width, activeTexture.image.height]
    : [1, 1];

  const uniforms = useMemo(() => ({
    uTexturePrev: { value: prevTexture },
    uTextureActive: { value: activeTexture },
    uProgress: { value: 1.0 },
    uResolution: { value: new THREE.Vector2(size.width, size.height) },
    uTextureSizePrev: { value: new THREE.Vector2(prevSize[0], prevSize[1]) },
    uTextureSizeActive: { value: new THREE.Vector2(activeSize[0], activeSize[1]) },
  }), [prevTexture, activeTexture, size, prevSize, activeSize]);

  // Update uniforms when textures or size change
  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTexturePrev.value = prevTexture;
      materialRef.current.uniforms.uTextureActive.value = activeTexture;
      materialRef.current.uniforms.uTextureSizePrev.value.set(prevSize[0], prevSize[1]);
      materialRef.current.uniforms.uTextureSizeActive.value.set(activeSize[0], activeSize[1]);
    }
  }, [prevTexture, activeTexture, prevSize[0], prevSize[1], activeSize[0], activeSize[1]]);

  useEffect(() => {
    if (materialRef.current) {
      materialRef.current.uniforms.uResolution.value.set(size.width, size.height);
    }
  }, [size.width, size.height]);

  return (
    <mesh>
      <planeGeometry args={[2, 2]} />
      <shaderMaterial
        ref={materialRef}
        transparent
        uniforms={uniforms}
        vertexShader={`
          varying vec2 vUv;
          void main() {
            vUv = uv;
            gl_Position = vec4(position, 1.0);
          }
        `}
        fragmentShader={`
          uniform sampler2D uTexturePrev;
          uniform sampler2D uTextureActive;
          uniform float uProgress;
          uniform vec2 uResolution;
          uniform vec2 uTextureSizePrev;
          uniform vec2 uTextureSizeActive;
          varying vec2 vUv;

          vec4 getTextureContain(sampler2D tex, vec2 uv, vec2 textureSize, vec2 viewportSize) {
            float sAspect = viewportSize.x / viewportSize.y;
            float tAspect = textureSize.x / textureSize.y;
            vec2 newUv = uv;
            if (sAspect > tAspect) {
              float scale = sAspect / tAspect;
              newUv.x = (uv.x - 0.5) * scale + 0.5;
              if (newUv.x < 0.0 || newUv.x > 1.0) {
                return vec4(0.0);
              }
            } else {
              float scale = tAspect / sAspect;
              newUv.y = (uv.y - 0.5) * scale + 0.5;
              if (newUv.y < 0.0 || newUv.y > 1.0) {
                return vec4(0.0);
              }
            }
            return texture2D(tex, newUv);
          }

          void main() {
            vec2 center = vec2(0.5);
            float dist = distance(vUv, center);
            
            float waveFactor = sin(uProgress * 3.14159265);
            float strength = 0.15;
            float frequency = 25.0;
            
            float ripple = sin(dist * frequency - uProgress * 12.0) * strength * waveFactor;
            
            vec2 dir = vUv - center;
            float len = length(dir);
            vec2 normDir = len > 0.0001 ? dir / len : vec2(0.0);
            
            vec2 distortedUv = vUv + normDir * ripple;
            
            vec4 texPrev = getTextureContain(uTexturePrev, distortedUv, uTextureSizePrev, uResolution);
            vec4 texActive = getTextureContain(uTextureActive, distortedUv, uTextureSizeActive, uResolution);
            
            vec4 finalColor = mix(texPrev, texActive, uProgress);
            gl_FragColor = finalColor;
          }
        `}
      />
    </mesh>
  );
}

export function RippleDisplacementSlider({
  slides,
  className,
}: RippleDisplacementSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [prevIndex, setPrevIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const progressRef = useRef(1.0);

  const handleNext = () => {
    if (isAnimating || !slides || slides.length === 0) return;
    setIsAnimating(true);
    setPrevIndex(activeIndex);
    const nextIndex = (activeIndex + 1) % slides.length;
    setActiveIndex(nextIndex);
  };

  const handlePrev = () => {
    if (isAnimating || !slides || slides.length === 0) return;
    setIsAnimating(true);
    setPrevIndex(activeIndex);
    const nextIndex = (activeIndex - 1 + slides.length) % slides.length;
    setActiveIndex(nextIndex);
  };

  // Trigger GSAP transition when activeIndex changes
  useEffect(() => {
    if (prevIndex !== activeIndex && slides && slides.length > 0) {
      progressRef.current = 0.0;
      const animObj = { val: 0.0 };
      
      const tween = gsap.to(animObj, {
        val: 1.0,
        duration: 1.2,
        ease: "power2.inOut",
        onUpdate: () => {
          progressRef.current = animObj.val;
        },
        onComplete: () => {
          setIsAnimating(false);
        },
      });

      return () => {
        tween.kill();
      };
    }
  }, [activeIndex, prevIndex, slides]);

  if (!slides || slides.length === 0) return null;

  return (
    <div className={cn("relative h-full w-full select-none overflow-hidden", className)}>
      {/* Three.js Canvas */}
      <div className="absolute inset-0">
        <Canvas>
          <OrthographicCamera
            makeDefault
            manual
            left={-1}
            right={1}
            top={1}
            bottom={-1}
            near={0.1}
            far={10}
            position={[0, 0, 1]}
          />
          <React.Suspense fallback={null}>
            <RippleScene
              slides={slides}
              activeIndex={activeIndex}
              prevIndex={prevIndex}
              progressRef={progressRef}
              isAnimating={isAnimating}
              setIsAnimating={setIsAnimating}
            />
          </React.Suspense>
        </Canvas>
      </div>

      {/* Info Overlay (Left Side) */}
      <div className="absolute bottom-6 left-6 z-10 max-w-sm pointer-events-none md:bottom-12 md:left-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIndex}
            initial={{ opacity: 0, y: 15, filter: "blur(4px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            exit={{ opacity: 0, y: -15, filter: "blur(4px)" }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            <span className="font-body text-xs uppercase tracking-widest text-orange font-semibold">
              Logo {String(activeIndex + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
            </span>
            <h3 className="display-type mt-2 text-2xl md:text-3xl text-paper">
              {slides[activeIndex].title}
            </h3>
            <p className="mt-2 font-body text-sm text-paper/60 leading-relaxed">
              {slides[activeIndex].description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls (Right Side) */}
      <div className="absolute bottom-6 right-6 z-10 flex gap-3 md:bottom-12 md:right-12">
        <button
          onClick={handlePrev}
          disabled={isAnimating}
          aria-label="Previous Slide"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/10 bg-black/60 text-paper transition-all hover:bg-orange hover:text-black disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <button
          onClick={handleNext}
          disabled={isAnimating}
          aria-label="Next Slide"
          className="flex h-11 w-11 items-center justify-center rounded-full border border-paper/10 bg-black/60 text-paper transition-all hover:bg-orange hover:text-black disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowRight className="h-5 w-5" />
        </button>
      </div>
    </div>
  );
}

export default RippleDisplacementSlider;
