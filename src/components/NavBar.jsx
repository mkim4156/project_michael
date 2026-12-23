"use client"

import { motion, AnimatePresence } from "motion/react";
import { useEffect, useState } from 'react';
import { Menu, X } from "lucide-react";
import { li, ul } from "motion/react-client";

export default function NavBar(){
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);

    const navLinks = [
        { label: "Projects", href: "#projects" },
        { label: "About Me", href: "#about" },
        { label: "Contact", href: "#contact" },
    ]

    const handleNavClick = (href) => {
        setMobileOpen(false);
        const el = document.querySelector(href);
        el?.scrollIntoView({ behavior: "smooth" });
    }

     useEffect(() => {
        const threshold = 40;
        const onScroll = () => setScrolled(window.scrollY > threshold)
        addEventListener("scroll", onScroll, { passive: true})

        return () => removeEventListener("scroll", onScroll, { passive: true});

     }, []); 

     return(
        <>
            <motion.header
                initial={{y: -20, opacity: 0}}
                animate={{y: 0, opacity: 1}}
                transition={{duration: 0.8,  ease:"easeOut"}}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${ scrolled ? "glass-strong shadow-lg shadow-black/20" : "bg-transparent border-y border-transparent"}`}
            >

                <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-12">
                    <a 
                        href="#"
                        onClick={(e) => {
                            e.preventDefault();
                            window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="font-display text-lg font-semibold tracking-tight text-white transition-opacity hover:opacity-80"
                    >
                        Michael
                    </a>

                    {/* Desktop nav */}
                    <ul className="hidden items-center gap-1 md:flex">
                        {navLinks.map((links) => (
                            <li key={links.label}>
                                <button 
                                    onClick={() => handleNavClick(links.href)}
                                    className="cursor-pointer rounded-full px-5 py-2 text-sm font-medium text-zinc-300 transition-all hover:bg-white/10 hover:text-white"
                                >
                                    {links.label}
                                </button>
                            </li>
                        ))}

                    </ul>
                    
                    {/* Mobile toggle */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="rounded-lg p-2 text-zinc-300 transition-colors hover:bg-white/10 hover:text-white md:hidden"
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? <X size={22} /> : <Menu size={22} />}
                    </button>
                </nav>
            </motion.header>

            {/* Mobile menu */}
            <AnimatePresence>
            {mobileOpen && (
                <motion.div
                    initial={{ y: -10, opacity: 1 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -10, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="fixed inset-x-0 top-[65px] z-40 glass-strong mx-4 rounded-2xl p-4 md:hidden"
                >
                    <ul className="flex flex-col gap-1">
                    {navLinks.map((links) => (
                        <li key={links.label}>
                            <button
                                onClick={() => handleNavClick(links.href)}
                                className="w-full rounded-xl px-4 py-3 text-left text-sm font-medium text-zinc-300 transition-colors hover:bg-white/10 hover:text-white"
                            >
                                {links.label}
                            </button>
                        </li>
                    ))}
                    </ul>

                </motion.div>
            )}
            </AnimatePresence>
        </>
    );
}