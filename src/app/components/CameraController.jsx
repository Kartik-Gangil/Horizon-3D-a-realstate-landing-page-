"use client";
import { useFrame } from "@react-three/fiber";
import { useScroll } from "@react-three/drei";
import * as THREE from "three";
import { useStore } from "../store/useStore";

// Define the path points: [x, y, z] for position and [x, y, z] for where the camera looks
const cameraPath = [
    { pos: [0, 2, 10], look: [0, 0, 0] },     // Section 0: Exterior
    { pos: [5, 1.5, 2], look: [0, 1, 0] },   // Section 1: Kitchen
    { pos: [-3, 4, 3], look: [2, 0, 0] },    // Section 2: Balcony
    { pos: [0, 10, 0.1], look: [0, 0, 0] },  // Section 3: Bird's Eye View
];

export default function CameraController() {
    const setSection = useStore((state) => state.setSection);

    useFrame((state) => {
        // Calculate scroll percentage (0 to 1)
        const scroll = window.scrollY / (document.body.offsetHeight - window.innerHeight);

        // Determine which "slice" of the path we are in
        const sectionIndex = Math.min(
            Math.floor(scroll * cameraPath.length),
            cameraPath.length - 1
        );

        setSection(sectionIndex);

        const target = cameraPath[sectionIndex];

        // Smoothly Lerp (Linear Interpolate) the position
        state.camera.position.lerp(new THREE.Vector3(...target.pos), 0.05);

        // Smoothly look at the target point
        const currentLookAt = new THREE.Vector3(...target.look);
        state.camera.lookAt(currentLookAt);
    });

    return null;
}