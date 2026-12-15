"use client"

import { motion } from 'motion/react';
import Image from 'next/image';

export default function About(){
    return (
        <section id="about" className="relative section-padding">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zinc-900/50 to-transparent" />
                <div className="relative mx-auto max-w-7xl">

                    <motion.div
                        initial={{ Y: 30, opacity: 0}}
                        whileInView={{ y: 0, opacity: 1}}
                        viewport={{ once: true, margin: "-80px"}}
                        transition={{ duration: 0.7}}
                        className="glass overflow-hidden rounded-3xl"
                    >
                        <div className="grid items-center gap-10 p-8 md:grid-cols-[280px_1fr] md:gap-14 md:p-12 lg:p-16">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.95 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: 0.15 }}
                                className="relative mx-auto aspect-square w-full max-w-[280px] overflow-hidden rounded-2xl"
                            >
                                <Image
                                    src='/images/profile.svg'
                                    alt='profile-picture'
                                    fill
                                    unoptimized
                                    className="object-cover"
                                    sizes="280px"
                                />
                                <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/10" />
                            </motion.div>

                            <div>
                                <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
                                    About Me
                                </p>
                                <h2 className="font-display text-3xl font-bold tracking-tight text-white md:text-4xl">
                                    Hey, I'm Michael
                                </h2>

                                <div className="mt-6 space-y-4">
                                    <p className="leading-relaxed text-zinc-400">
                                        Hi, I'm Michael — a developer passionate about crafting clean, modern web experiences. I love turning ideas into polished products that people actually enjoy using.
                                    </p>
                                    <p className="leading-relaxed text-zinc-400">
                                        When I'm not coding, you'll find me exploring new tech, refining my craft, and working on side projects that push my skills further.
                                    </p>
                                </div>

                                <div className="mt-8">
                                    <p className="mb-3 text-sm font-medium text-zinc-500">
                                    Skills & Tools
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        <span
                                            className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-zinc-300"
                                        >
                                            React
                                        </span>
                                        <span
                                            className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-zinc-300"
                                        >
                                            Node.js
                                        </span>
                                        <span
                                            className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-zinc-300"
                                        >
                                            Tailwind CSS
                                        </span>
                                        <span
                                            className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-zinc-300"
                                        >
                                            Python
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>


                    </motion.div>
                </div>

        </section>
    )
}