"use client";
import { motion } from "framer-motion";
import { useStore } from "../store/useStore";
import Link from "next/link";
import { useEffect } from "react";
import Navbar from "../components/Navbar";

const locations = [
    {
        name: "Mumbai",
        area: "Worli / South Mumbai",
        description: "India's most valuable real estate, offering breathtaking Arabian Sea views and ultra-modern skyscrapers.",
        image: "/mumbai_worli_luxury_apartment_1774626691763.png"
    },
    {
        name: "New Delhi",
        area: "Lutyens' Delhi",
        description: "Sprawling colonial mansions meeting modern minimalist architecture in the heart of the capital.",
        image: "/delhi_lutyens_modern_bungalow_1774626753916.png"
    },
    {
        name: "Bangalore",
        area: "Indiranagar",
        description: "The silicon capital's elite hub, featuring contemporary villas integrated with lush green landscapes.",
        image: "/bangalore_indiranagar_luxury_villa_1774627052729.png"
    },
    {
        name: "Hyderabad",
        area: "Jubilee Hills",
        description: "Dramatic hill-top architecture blending traditional sandstone with futuristic glass designs.",
        image: "/hyderabad_jubilee_hills_mansion_1774627254567.png"
    },
    {
        name: "Gurugram",
        area: "Golf Course Road",
        description: "A vertical city of steel and glass, housing India's most iconic luxury high-rises and penthouses.",
        image: "/gurugram_golf_course_penthouse_1774627355025.png"
    },
    {
        name: "Pune",
        area: "Koregaon Park",
        description: "Sophisticated urban living nestled within historic tree-lined avenues and Zen-inspired boutique condos.",
        image: "/pune_koregaon_park_luxury_condo_1774627450802.png"
    }
];

export default function LocationsPage() {
    const theme = useStore((state) => state.theme);

    useEffect(() => {
        if (theme === 'dark') {
            document.documentElement.classList.add('dark');
        } else {
            document.documentElement.classList.remove('dark');
        }
    }, [theme]);

    return (
        <main className={`min-h-screen transition-colors duration-500 overflow-x-hidden ${theme === 'dark' ? 'bg-[#050a14]' : 'bg-white'}`}>
            <Navbar />
            
            <div className="pt-24 md:pt-32 pb-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto">
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="mb-12 md:mb-16"
                >
                    <span className="text-gray-400 text-[10px] uppercase tracking-[0.3em] font-bold mb-4 block underline underline-offset-8">Curated Collection</span>
                    <h1 className={`text-5xl sm:text-6xl md:text-7xl font-bold tracking-tighter italic ${theme === 'dark' ? 'text-white' : 'text-black'}`}>
                        Premium <br />Destinations.
                    </h1>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                    {locations.map((loc, i) => (
                        <motion.div
                            key={loc.name}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1, duration: 0.8 }}
                            className="group"
                        >
                            <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] md:rounded-[2rem] glass border-white/10 shadow-2xl mb-6">
                                <motion.img 
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 0.8 }}
                                    src={loc.image} 
                                    alt={loc.name} 
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 bg-gradient-to-t from-black/80 to-transparent">
                                    <span className="text-gold text-[10px] uppercase font-bold tracking-[0.2em] mb-2 block">{loc.area}</span>
                                    <h3 className="text-white text-2xl md:text-3xl font-bold tracking-tight">{loc.name}</h3>
                                </div>
                            </div>
                            <p className={`text-sm leading-relaxed ${theme === 'dark' ? 'text-gray-400' : 'text-gray-500'}`}>
                                {loc.description}
                            </p>
                            <button className="mt-4 md:mt-6 text-[10px] uppercase font-bold tracking-widest text-gold border-b border-gold pb-1 hover:text-white hover:border-white transition-all">
                                View Listings
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>

            <footer className="py-24 px-6 md:px-12 lg:px-24 border-t border-gray-100 dark:border-white/5">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-end gap-10">
                    <div>
                        <span className={`font-bold tracking-tighter text-2xl ${theme === 'dark' ? 'text-white' : 'text-black'}`}>HORIZON<span className="text-gray-400 font-light">3D</span></span>
                        <p className="text-gray-400 text-[10px] uppercase tracking-widest leading-loose mt-4">
                            Architectural Excellence <br />
                            Digitally Crafted.
                        </p>
                    </div>
                </div>
            </footer>
        </main>
    );
}
