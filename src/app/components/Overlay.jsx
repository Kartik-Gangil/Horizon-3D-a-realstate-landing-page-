"use client";
import { useEffect } from "react";
import { useStore } from "../store/useStore";
import { useProgress } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "./Navbar";
import Link from "next/link";

export function Loader() {
    const { progress, active } = useProgress();
    const theme = useStore((state) => state.theme);

    return (
        <AnimatePresence>
            {(active || progress < 100) && (
                <motion.div
                    exit={{ opacity: 0 }}
                    className={`fixed inset-0 z-[100] flex flex-col items-center justify-center transition-colors duration-500 ${theme === 'dark' ? 'bg-[#0a0a0a]' : 'bg-white'}`}
                >
                    <motion.h1 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={`text-2xl md:text-4xl font-light tracking-[0.3em] md:tracking-[0.5em] mb-8 transition-colors duration-500 ${theme === 'dark' ? 'text-white' : 'text-black'}`}
                    >
                        HORIZON 3D
                    </motion.h1>
                    <div className={`w-64 md:w-80 h-[2px] relative overflow-hidden rounded-full transition-colors duration-500 ${theme === 'dark' ? 'bg-white/10' : 'bg-gray-100'}`}>
                        <motion.div
                            className={`absolute inset-0 origin-left transition-colors duration-500 ${theme === 'dark' ? 'bg-white' : 'bg-black'}`}
                            style={{ scaleX: progress / 100 }}
                        />
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

export function Content() {
    const { floorMaterial, setFloorMaterial, theme } = useStore();

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    return (
        <div className="relative z-10 w-full overflow-x-hidden">
            <Navbar />

            {/* SECTION 0: HERO */}
            <section className="min-h-screen flex items-center pt-24 pb-12 px-6 md:px-12 lg:px-24">
                <motion.div 
                    initial={{ opacity: 0, y: 30 }} 
                    whileInView={{ opacity: 1, y: 0 }} 
                    transition={{ duration: 1 }}
                    className="max-w-xl md:max-w-2xl"
                >
                    <span className="text-[10px] uppercase tracking-[0.3em] text-gray-400 font-bold mb-4 md:mb-6 block">Est. 2024 • Bespoke Architecture</span>
                    <h1 className={`text-6xl sm:text-7xl md:text-8xl lg:text-9xl font-bold leading-[0.9] tracking-tighter mb-6 md:mb-8 italic transition-colors duration-500 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
                        The <br className="hidden sm:block" />Bamboo <br className="hidden sm:block" />House.
                    </h1>
                    <p className={`max-w-md text-sm md:text-base leading-relaxed mb-8 md:mb-10 transition-colors duration-500 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                        A seamless blend of modern geometry and organic materials. Experience the future of sustainable luxury through our immersive cinematic tour.
                    </p>
                    <div className="flex items-center gap-6">
                        <Link href={'/locations'} className={`w-12 h-12 cursor-pointer rounded-full border flex items-center justify-center transition-all group ${theme === 'dark' ? 'border-white/20 hover:bg-white hover:text-black' : 'border-gray-200 hover:bg-black hover:text-white'}`}>
                            <span className="text-lg group-hover:translate-x-0.5 transition-transform">→</span>
                        </Link>
                        <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400">Begin Journey</span>
                    </div>
                </motion.div>
            </section>

            {/* SECTION 1: CUSTOMIZATION */}
            <section className="min-h-screen flex items-center justify-center lg:justify-end py-24 px-6 md:px-12 lg:px-24">
                <motion.div 
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="w-full max-w-md glass p-8 md:p-12 rounded-[30px] md:rounded-[40px] shadow-2xl border-white/50"
                >
                    <span className="text-[10px] uppercase font-bold tracking-widest text-gray-400 mb-4 block underline underline-offset-8">Customization</span>
                    <h2 className={`text-3xl md:text-4xl font-bold mb-6 tracking-tighter transition-colors duration-500 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>Bespoke Finishes</h2>
                    <p className={`text-sm leading-relaxed mb-8 md:mb-10 transition-colors duration-500 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                        Tailor the atmosphere to your preference. Select from our curated range of sustainable flooring materials.
                    </p>

                    <div className="flex flex-wrap items-center gap-5">
                        {['oak', 'marble', 'concrete'].map((m) => (
                            <div key={m} className="flex flex-col items-center gap-3">
                                <button
                                    onClick={() => setFloorMaterial(m)}
                                    className={`w-12 h-12 md:w-14 md:h-14 rounded-full border-2 transition-all duration-500 ${floorMaterial === m ? (theme === 'dark' ? 'border-white scale-110 shadow-[0_0_20px_rgba(255,255,255,0.3)]' : 'border-black scale-110 shadow-lg') : 'border-transparent opacity-50 hover:opacity-100'}`}
                                    style={{ backgroundColor: m === 'oak' ? '#d2b48c' : m === 'marble' ? '#fff' : '#666' }}
                                />
                                <span className={`text-[9px] uppercase font-bold tracking-tighter transition-colors ${floorMaterial === m ? (theme === 'dark' ? 'text-white' : 'text-black') : 'text-gray-400'}`}>{m}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </section>

            {/* SECTION 2: CTA & FOOTER */}
            <section className="min-h-screen flex flex-col justify-between pt-32 pb-12 px-6 md:px-12 lg:px-24">
                <motion.div 
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="max-w-xl"
                >
                    <h2 className={`text-4xl sm:text-5xl md:text-6xl font-bold tracking-tighter leading-tight mb-8 md:mb-10 transition-colors duration-500 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>Define your <br className="hidden sm:block" /> own horizon.</h2>
                    <button className={`w-full sm:w-auto px-10 md:px-12 py-4 md:py-5 rounded-full font-bold text-xs md:text-sm tracking-widest transition-all active:scale-95 shadow-xl ${theme === 'dark' ? 'bg-gold text-black hover:bg-white' : 'bg-black text-white hover:bg-gray-800'}`}>
                        SCHEDULE A PRIVATE VIEWING
                    </button>
                </motion.div>

                <footer className="mt-24 pt-8 md:pt-12 border-t border-gray-100 dark:border-white/5 flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
                    <div className="flex flex-col gap-4">
                        <span className={`font-bold tracking-tighter text-2xl transition-colors duration-500 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>HORIZON<span className="text-gray-400 font-light">3D</span></span>
                        <p className="text-gray-400 text-[10px] uppercase tracking-widest leading-loose">
                            Architectural Excellence <br />
                            Digitally Crafted.
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-10 md:gap-20">
                        <div className="flex flex-col gap-4">
                            <span className={`text-[10px] uppercase font-bold border-b pb-1 transition-colors duration-500 ${theme === 'dark' ? 'text-white border-white' : 'text-black border-black'}`}>Connect</span>
                            <div className={`flex flex-col gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-tighter transition-colors duration-500`}>
                                <a href="#" className="hover:text-gold transition-colors">Instagram</a>
                                <a href="#" className="hover:text-gold transition-colors">LinkedIn</a>
                            </div>
                        </div>
                        <div className="flex flex-col gap-4">
                            <span className={`text-[10px] uppercase font-bold border-b pb-1 transition-colors duration-500 ${theme === 'dark' ? 'text-white border-white' : 'text-black border-black'}`}>Legal</span>
                            <div className={`flex flex-col gap-2 text-[10px] font-bold text-gray-400 uppercase tracking-tighter transition-colors duration-500`}>
                                <a href="#" className="hover:text-gold transition-colors">Privacy</a>
                                <a href="#" className="hover:text-gold transition-colors">Terms</a>
                            </div>
                        </div>
                    </div>
                </footer>
            </section>
        </div>
    );
}