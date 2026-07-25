"use client";

import React, { useRef, useEffect, useMemo } from "react";
import { useScroll, MotionValue } from "framer-motion";
import { Canvas, useFrame, useLoader, useThree } from "@react-three/fiber";
import { OrthographicCamera } from "@react-three/drei";
import * as THREE from "three";
import { cn } from "@/lib/utils";

export interface ScrollDissolveRevealProps {
    imageFront: string;
    imageBack: string;
    className?: string;
    containerClassName?: string;
    scrollContainerRef?: React.RefObject<HTMLElement | null>;
    /** Tinggi total area scroll yang dibutuhkan untuk 1 siklus dissolve.
     *  Default "300vh" cocok untuk hero full-page. Untuk dipakai di dalam
     *  card kecil dengan scroll sendiri, pakai nilai px, mis. "1800px". */
    scrollLength?: string;
    /** Class untuk elemen sticky (canvas wrapper). Default "h-screen" untuk
     *  hero full-page. Untuk di dalam card, pakai "h-full". */
    stickyClassName?: string;
}

interface SceneProps {
    imageFront: string;
    imageBack: string;
    scrollYProgress: MotionValue<number>;
}

function Scene({ imageFront, imageBack, scrollYProgress }: SceneProps) {
    const materialRef = useRef<THREE.ShaderMaterial>(null);
    const { size } = useThree();

    // Load textures
    const [texFront, texBack] = useLoader(THREE.TextureLoader, [imageFront, imageBack]);

    // Ensure textures filter settings are optimal (using array wrapper to bypass hook immutability check)
    useEffect(() => {
        [texFront, texBack].forEach((tex) => {
            if (tex) {
                tex.minFilter = THREE.LinearFilter;
                tex.generateMipmaps = false;
            }
        });
    }, [texFront, texBack]);

    // Update uProgress in the frame loop based on framer-motion's scroll position
    useFrame(() => {
        if (materialRef.current) {
            materialRef.current.uniforms.uProgress.value = scrollYProgress.get();
        }
    });

    const frontSize = texFront?.image ? [texFront.image.width, texFront.image.height] : [1, 1];
    const backSize = texBack?.image ? [texBack.image.width, texBack.image.height] : [1, 1];

    // Setup initial uniforms as a memoized value to avoid ref-access-during-render errors
    const uniforms = useMemo(() => ({
        uTextureFront: { value: texFront },
        uTextureBack: { value: texBack },
        uProgress: { value: 0 },
        uResolution: { value: new THREE.Vector2(size.width, size.height) },
        uTextureSizeFront: { value: new THREE.Vector2(frontSize[0], frontSize[1]) },
        uTextureSizeBack: { value: new THREE.Vector2(backSize[0], backSize[1]) },
    }), [texFront, texBack, size, frontSize, backSize]);

    // Update uniforms when dependencies change
    useEffect(() => {
        if (materialRef.current) {
            materialRef.current.uniforms.uTextureFront.value = texFront;
            materialRef.current.uniforms.uTextureBack.value = texBack;
            materialRef.current.uniforms.uTextureSizeFront.value.set(frontSize[0], frontSize[1]);
            materialRef.current.uniforms.uTextureSizeBack.value.set(backSize[0], backSize[1]);
        }
    }, [texFront, texBack, frontSize, backSize]);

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
                    uniform sampler2D uTextureFront;
                    uniform sampler2D uTextureBack;
                    uniform float uProgress;
                    uniform vec2 uResolution;
                    uniform vec2 uTextureSizeFront;
                    uniform vec2 uTextureSizeBack;
                    varying vec2 vUv;

                    float rand(vec2 co){
                        return fract(sin(dot(co, vec2(12.9898, 78.233))) * 43758.5453);
                    }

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
                        vec4 texFront = getTextureContain(uTextureFront, vUv, uTextureSizeFront, uResolution);
                        vec4 texBack = getTextureContain(uTextureBack, vUv, uTextureSizeBack, uResolution);
                        
                        // Noise-based dissolve
                        float noise = rand(vUv * 250.0);
                        
                        float edgeWidth = 0.15;
                        float threshold = uProgress * (1.0 + edgeWidth * 2.0) - edgeWidth;
                        float alpha = smoothstep(threshold - edgeWidth, threshold + edgeWidth, noise);
                        
                        vec4 finalColor = mix(texFront, texBack, 1.0 - alpha);
                        gl_FragColor = finalColor;
                    }
                `}
            />
        </mesh>
    );
}

function ScrollDissolveRevealInner({
    imageFront,
    imageBack,
    className,
    containerClassName,
    scrollContainerRef,
    scrollLength = "300vh",
    stickyClassName = "h-screen",
}: ScrollDissolveRevealProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
        ...(scrollContainerRef && { container: scrollContainerRef })
    });

    return (
        <div
            ref={containerRef}
            className={cn("relative w-full", containerClassName)}
            style={{ height: scrollLength }}
        >
            <div className={cn("sticky top-0 w-full", stickyClassName, className)}>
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
                        <Scene
                            imageFront={imageFront}
                            imageBack={imageBack}
                            scrollYProgress={scrollYProgress}
                        />
                    </React.Suspense>
                </Canvas>
            </div>
        </div>
    );
}

export function ScrollDissolveReveal(props: ScrollDissolveRevealProps) {
    const [isHydrated, setIsHydrated] = React.useState(false);

    React.useEffect(() => {
        const handle = requestAnimationFrame(() => {
            setIsHydrated(true);
        });
        return () => cancelAnimationFrame(handle);
    }, []);

    // Wait until hydrated if using custom container scroll ref to avoid Framer Motion initialization error
    if (props.scrollContainerRef && !isHydrated) {
        return (
            <div
                className={cn("relative w-full", props.containerClassName)}
                style={{ height: props.scrollLength || "300vh" }}
            />
        );
    }

    return <ScrollDissolveRevealInner {...props} />;
}

export default ScrollDissolveReveal;