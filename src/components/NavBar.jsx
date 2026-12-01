"use client"

import { motion } from "motion/react";
import { useEffect, useState } from 'react';

export default function NavBar(){

    const navLinks = ["Home", "Projects", "About Me", "Contact"]

     const [scrolled, setScrolled] = useState(false);

     useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 40);
        window.addEventListener("scroll", onScroll, { passive: true})

        return () => window.removeEventListener("scroll", onScroll);
     }, []);

    return(
        <motion.header
            initial={{y: -20, opacity: 0}}
            animate={{y: 0, opacity: 1}}
            transition={{duration: 0.8,  ease:"easeOut"}}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
                scrolled
                    ? "glass-strong shadow-lg shadow-black/20"
                    : "bg-transparent border-b border-transparent"
            }`}
        >

            <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12">
                <a href="" className="font-display text-lg font-semibold tracking-tight text-white transition-opacity hover:opacity-80">
                    Michael
                </a>
                
                
                <ul className="hidden items-center gap-1 md:flex">
                    {navLinks.map((links) =>(
                        <li key={links}>
                            <button
                                className="cursor-pointer rounded-full px-5 py-2 text-sm font-medium text-zinc-300 transition-all hover:bg-white/10 hover:text-white"

                                >
                                {links}
                            </button>
                        </li>
                    ))}
                </ul>

            </nav>
        </motion.header>

    );
}