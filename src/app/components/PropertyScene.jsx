"use client";
import { Suspense, useState, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF, Environment, ContactShadows, PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { useStore } from "../store/useStore";

// Define the camera path: [x, y, z] for position and [x, y, z] for looking at
const cameraPath = [
    { pos: [13, 3, 13], look: [0, 1, 0] },      // Section 0: Hero (Fibonacci 13)
    { pos: [-8, 5, -13], look: [0, -1, 0] },    // Section 1: Interior (Fibonacci 8, 5, -13)
    { pos: [21, 13, 21], look: [3, 0, 0] },     // Section 2: Balcony View (Fibonacci 21, 13)
];

function CameraController() {
    const setSection = useStore((state) => state.setSection);
    const { size } = useThree();
    const isMobile = size.width < 768;

    useFrame((state) => {
        // Calculate scroll percentage
        const scroll = window.scrollY / (document.body.offsetHeight - window.innerHeight);
        const sectionIndex = Math.min(Math.floor(scroll * cameraPath.length), cameraPath.length - 1);

        setSection(sectionIndex);
        const target = cameraPath[sectionIndex];

        // Adaptive position for mobile (move camera back slightly if on mobile)
        const adjustedPos = isMobile 
            ? [target.pos[0] * 1.5, target.pos[1] * 1.2, target.pos[2] * 1.5] 
            : target.pos;

        // Smooth camera transition (Lerping)
        state.camera.position.lerp(new THREE.Vector3(...adjustedPos), 0.05);
        state.camera.lookAt(new THREE.Vector3(...target.look));
    });
    return null;
}

function PropertyModel() {
    const floorType = useStore((state) => state.floorMaterial);
    const colors = { oak: "#d2b48c", marble: "#ffffff", concrete: "#808080" };
    const { size } = useThree();
    const isMobile = size.width < 768;

    // Use useGLTF for the converted .glb file
    const { scene } = useGLTF("/Bambo_House.glb");

    // Memoize the responsive scale
    const responsiveScale = useMemo(() => isMobile ? 0.65 : 1, [isMobile]);

    return (
        <group position={[0, isMobile ? -0.5 : -1, 0]} scale={responsiveScale}>
            <primitive object={scene} />

            {/* Interactive floor mesh */}
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]} receiveShadow>
                <planeGeometry args={[5.8, 5.8]} />
                <meshStandardMaterial
                    color={colors[floorType]}
                    roughness={floorType === 'marble' ? 0.05 : 0.8}
                    metalness={floorType === 'marble' ? 0.2 : 0}
                />
            </mesh>
        </group>
    );
}

export default function PropertyScene() {
    const [dpr, setDpr] = useState(1.5);
    const theme = useStore((state) => state.theme);

    return (
        <div className={`fixed top-0 left-0 w-full h-screen -z-10 transition-colors duration-1000 ${theme === 'dark' ? 'bg-[#050a14]' : 'bg-white'}`}>
            <Canvas shadows dpr={dpr}>
                <PerformanceMonitor onDecline={() => setDpr(1)} />
                <Suspense fallback={null}>
                    <CameraController />
                    <Environment preset={theme === 'dark' ? 'night' : 'city'} blur={0.8} />
                    
                    <PropertyModel />
                    
                    {/* Interior Night Glow */}
                    {theme === 'dark' && (
                        <group>
                            <pointLight position={[0, 1.5, 0]} intensity={25} color="#ffcc80" distance={15} decay={2} castShadow />
                            <pointLight position={[2, 1, -2]} intensity={15} color="#ff9900" distance={10} decay={2} />
                            <pointLight position={[-2, 1, 2]} intensity={10} color="#ffcc80" distance={8} decay={2} />
                        </group>
                    )}

                    <ContactShadows 
                        opacity={theme === 'dark' ? 0.8 : 0.4} 
                        scale={25} 
                        blur={2.4} 
                        far={10} 
                        resolution={512} 
                        color={theme === 'dark' ? "#000510" : "#000000"}
                    />
                </Suspense>
            </Canvas>
        </div>
    );
}