"use client"

import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import Image from 'next/image';

export default function Hero(){

    return (
        <section id='michael' className="relative flex min-h-screen items-center overflow-hidden">
            <div className="absolute inset-0">
                <Image
                    src='/images/hero-bg.svg'
                    alt="Background"
                    fill
                    priority
                    unoptimized
                    className="object-cover object-center"
                    sizes="100vw"
                />

                <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/80" />
                <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/30" />
            </div>



            <div className='relative z-10 w-full section-padding pt-28 pb-20'>
                <div className="mx-auto flex max-w-6xl flex-col-reverse items-center justify-between gap-10 lg:flex-row lg:gap-16">
                    <div className="w-full max-w-xl text-center lg:text-left">
                        <motion.p 
                            initial={{y: 20, opacity:0}}
                            animate={{y: 0, opacity:1}}
                            transition={{duration:0.7, delay:0.2}}
                            className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-zinc-400"
                        >
                            Portfolio
                        </motion.p>

                        <motion.h1 
                            initial={{y: 30, opacity:0}}
                            animate={{y: 0, opacity:1}}
                            transition={{ duration: 0.8, delay: 0.35 }}
                            className="font-display text-5xl font-bold leading-[1.1] tracking-tight text-white md:text-7xl lg:text-8xl"
                        >
                            Michael
                        </motion.h1>

                        <motion.p
                            initial={{y: 20, opacity:0}}
                            animate={{y: 0, opacity:1}}
                            transition={{ duration: 0.7, delay: 0.5 }}
                            className="mt-4 max-w-xl text-lg text-zinc-300 md:text-xl"
                        >
                            Developer & Creator
                            <span className="text-zinc-500"> — </span>
                            Building thoughtful digital experiences.
                        </motion.p>

                        <motion.div
                            initial={{y: 20, opacity:0}}
                            animate={{y: 0, opacity:1}}
                            transition={{ duration: 0.7, delay: 0.65 }}
                            className="mt-10 flex flex-wrap gap-4 justify-center lg:justify-start"
                        >
                            <a href='#projects' className="rounded-full bg-zinc-200 text-zinc-950 px-7 py-3 text-sm font-semibold transition-transform hover:scale-105 active:scale-95">View My Work</a>
                            <a href='#contact' className="glass rounded-full px-7 py-3 text-sm font-semibold text-white transition-all hover:bg-white/10">Get in Touch</a>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ y: 30, opacity: 0}}
                        animate={{ y: 0, opacity: 1}}
                        transition={{ duration: 1, delay: 0.80}}
                        className="pointer-events-none z-10 w-[320px] sm:w-[440px] lg:w-[620px] shrink-0"
                    >
                        <Image
                            src="/images/transparent2.png"
                            alt="Michael Kim"
                            width={700}
                            height={700}
                            priority
                            className="h-auto w-full brightness-65 drop-shadow-[0_20px_35px_rgba(0,0,0,0.55)]"
                        />
                        
                    </motion.div>
                </div>
            </div>
            
            <motion.a
                href="#projects"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2 text-zinc-500 transition-colors hover:text-white"
                aria-label="Scroll to projects"
            >

                <ChevronDown size={28} className='animate-float'/>
            </motion.a>

            
        </section>
    )
}