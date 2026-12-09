"use client"
import { motion } from 'motion/react';

export default function Projects(){
    return (
        <section id="projects" className="relative section-padding">
            <div className="mx-auto max-w-7xl">
                <motion.div
                    initial={{ y: 20, opacity: 0}}
                    whileInView={{y: 0, opacity: 1}}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{duration: 0.6}}
                    className='mb-16'
                >
                    <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
                        Portfolio
                    </p>
                    <h2 className="font-display text-4xl font-bold tracking-tight text-white md:text-5xl">
                        Selected Projects
                    </h2>
                    <p className="mt-4 max-w-lg text-zinc-400">
                        A collection of projects. I've built - each one a step in my journey as a developer.
                    </p>
                </motion.div>

            </div>
        </section>
    )
}