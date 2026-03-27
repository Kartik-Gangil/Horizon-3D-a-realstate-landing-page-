import { Html } from "@react-three/drei";
import { useState } from "react";

export default function Hotspot({ position, label, info }) {
    const [open, setOpen] = useState(false);

    return (
        <group position={position}>
            <Html distanceFactor={10}>
                <div className="flex flex-col items-center">
                    {/* The Pulse Dot */}
                    <button
                        onClick={() => setOpen(!open)}
                        className="w-4 h-4 bg-white border-2 border-black rounded-full animate-pulse cursor-pointer hover:scale-125 transition-transform"
                    />

                    {/* The Info Tooltip */}
                    {open && (
                        <div className="mt-2 w-48 bg-black/90 text-white p-3 rounded-lg text-xs backdrop-blur-md shadow-2xl">
                            <p className="font-bold border-b border-gray-600 pb-1 mb-1">{label}</p>
                            <p className="text-gray-300">{info}</p>
                        </div>
                    )}
                </div>
            </Html>
        </group>
    );
}