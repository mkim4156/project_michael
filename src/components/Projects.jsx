"use client"

import Image from 'next/image';
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { projects } from "../../lib/projects";

const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 }}
};

const item = {
    hidden: { y: 70, opacity: 0},
    show: { y: 0, opacity: 1, transition: { duration: 0.6, ease: "easeOut" } }
};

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

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-60px" }}
                    className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
                >
                    {projects.map((project) => (
                        <motion.article
                            key={project.id}
                            variants={item}
                            className="group glass overflow-hidden rounded-2xl transition-all duration-300 hover:bg-white/[0.08]"
                        >
                            <div className="relative aspect-[16/10] overflow-hidden bg-zinc-800">
                                <Image
                                    src={project.image}
                                    alt={project.title}
                                    fill
                                    unoptimized
                                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            </div>

                            <div className='p-6'>
                                <h3 className='font-display text-xl font-semibold text-white'>
                                    {project.title}
                                </h3>
                                <p className='mt-2 text-sm leading-relaxed text-zinc-400'>
                                    {project.description}
                                </p>

                                <div className='mt-4 flex flex-wrap gap-2'>
                                    {project.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className='rounded-full bg-white/5 px-3 py-1 text-xs font-medium text-zinc-400'
                                        >
                                            {tag}
                                        </span>
                                    ))}
                                </div>

                                <div className='mt-5 flex gap-3'>
                                    {project.liveUrl && (
                                        <a
                                            href={project.liveUrl}
                                            target='_blank'
                                            rel="noopener noreferrer"
                                            className='inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 transition-colors hover:text-white'
                                        >
                                            <ExternalLink size={14}/>
                                            Live
                                        </a>
                                    )}

                                    {project.githubUrl && (
                                        <a
                                            href={project.githubUrl}
                                            target='_blank'
                                            rel='noopener noreferrer'
                                            className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-300 transition-colors hover:text-white"
                                        >
                                            <SiGithub size={14} />
                                            Code
                                        </a>
                                    )}
                                </div>

                            </div>
                        </motion.article>
                    ))}
                </motion.div>
            </div>
        </section>
    )
}