"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useStore } from "../store/useStore";
import Link from "next/link";

const SunIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="5"></circle>
        <line x1="12" y1="1" x2="12" y2="3"></line>
        <line x1="12" y1="21" x2="12" y2="23"></line>
        <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
        <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
        <line x1="1" y1="12" x2="3" y2="12"></line>
        <line x1="21" y1="12" x2="23" y2="12"></line>
        <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
        <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
    </svg>
);

const MoonIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
    </svg>
);

function ThemeToggle() {
    const { theme, toggleTheme } = useStore();
    
    return (
        <button 
            onClick={toggleTheme}
            className={`w-10 h-10 rounded-full glass flex items-center justify-center transition-all bg-opacity-20 hover:bg-opacity-40 active:scale-90 ${theme === 'dark' ? 'text-gold' : 'text-black'}`}
        >
            <AnimatePresence mode="wait">
                <motion.div
                    key={theme}
                    initial={{ y: 20, opacity: 0, rotate: -45 }}
                    animate={{ y: 0, opacity: 1, rotate: 0 }}
                    exit={{ y: -20, opacity: 0, rotate: 45 }}
                    transition={{ duration: 0.3 }}
                >
                    {theme === 'dark' ? <MoonIcon /> : <SunIcon />}
                </motion.div>
            </AnimatePresence>
        </button>
    );
}

export default function Navbar() {
    const theme = useStore((state) => state.theme);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navLinks = [
        { name: "3D Experience", href: "/" },
        { name: "Locations", href: "/locations" },
        { name: "The Brand", href: "#" },
    ];

    return (
        <>
            <motion.nav 
                initial={{ y: -100, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-[60] w-[95%] max-w-5xl"
            >
                <div className="glass px-6 md:px-8 py-3 md:py-4 rounded-full flex items-center justify-between shadow-2xl">
                    <Link href="/" className={`font-bold tracking-tighter text-lg md:text-xl transition-colors duration-500 ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
                        HORIZON<span className="text-gray-400 font-light">3D</span>
                    </Link>
                    
                    <div className="hidden lg:flex items-center gap-10 text-[11px] uppercase tracking-widest font-bold transition-colors duration-500 ${theme === 'dark' ? 'text-gray-400' : 'text-gray-600'}">
                        {navLinks.map(link => (
                            <Link key={link.name} href={link.href} className="hover:text-gold transition-colors">{link.name}</Link>
                        ))}
                    </div>

                    <div className="flex items-center gap-3 md:gap-6">
                        <ThemeToggle />
                        <button className="hidden sm:block px-6 md:px-8 py-2 md:py-3 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all active:scale-95 shadow-xl bg-black text-white dark:bg-gold dark:text-black">
                            Inquire
                        </button>
                        <button 
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="lg:hidden w-10 h-10 rounded-full glass flex items-center justify-center"
                        >
                            <div className="flex flex-col gap-1">
                                <motion.span 
                                    animate={{ rotate: isMenuOpen ? 45 : 0, y: isMenuOpen ? 6 : 0 }}
                                    className={`w-5 h-[2px] ${theme === 'dark' ? 'bg-white' : 'bg-black'}`}
                                />
                                <motion.span 
                                    animate={{ opacity: isMenuOpen ? 0 : 1 }}
                                    className={`w-5 h-[2px] ${theme === 'dark' ? 'bg-white' : 'bg-black'}`}
                                />
                                <motion.span 
                                    animate={{ rotate: isMenuOpen ? -45 : 0, y: isMenuOpen ? -6 : 0 }}
                                    className={`w-5 h-[2px] ${theme === 'dark' ? 'bg-white' : 'bg-black'}`}
                                />
                            </div>
                        </button>
                    </div>
                </div>
            </motion.nav>

            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[55] glass flex items-center justify-center"
                    >
                        <div className="flex flex-col items-center gap-8">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ y: 20, opacity: 0 }}
                                    animate={{ y: 0, opacity: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <Link 
                                        href={link.href} 
                                        onClick={() => setIsMenuOpen(false)}
                                        className={`text-4xl font-bold tracking-tighter ${theme === 'dark' ? 'text-white hover:text-gold' : 'text-black hover:text-gold'}`}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
