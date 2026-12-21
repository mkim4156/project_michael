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
                                    src='/images/office2.png'
                                    alt='/images/profile.svg'
                                    fill
                                    unoptimized
                                    className="object-cover"
                                    sizes="380px"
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
                                        I'm a passionate developer who dreams of turning ideas into reality with modern tech. What excites me most is the thought of building something that makes people's lives easier—or just makes them smile.
                                    </p>                                    
                                    <p className="leading-relaxed text-zinc-400">
                                        While I don't see myself as a natural genius, I know that earned experience, accountability, and high integrity make me a far stronger candidate over time.
                                    </p>
                                    <p className="leading-relaxed text-zinc-400">
                                        Having lived across Seoul, Auburn, San Francisco, and Irvine, I've connected with people from wildly different cultures and backgrounds. That experience gave me more than just social skills—it taught me how to listen, accommodate different perspectives, and work effortlessly with anyone.
                                        {/* From Seoul to Auburn, San Francisco, and Irvine, living around so many different people taught me how to understand, adapt to, and genuinely connect with anyone. I take real pride in being the person who can bridge perspectives and make collaboration feel easy.*/}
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