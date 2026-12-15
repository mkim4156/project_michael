"use client"

import { motion } from 'motion/react';

export default function Contact(){
    return(
        <section id="contact" className="relative section-padding pb-32">
            <div className="mx-auto max-w-7xl">
                <motion.div
                    initial={{ y: 20, opacity: 0}}
                    whileInView={{ y:0, opacity: 1}}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.6 }}
                    className="mb-12 text-center"
                >
                    <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-zinc-500">
                        Contact
                    </p>
                    <h2 className="font-display text-4xl font-bold tracking-tight text-white md:text-5xl">
                        Let's Connect
                    </h2>
                    <p className="mx-auto mt-4 max-w-md text-zinc-400">
                        Have a project in mind or just want to say hi? Drop me a message and
                        I'll get back to you.
                    </p>
                </motion.div>





                <p className="mt-10 text-center text-sm text-zinc-600">
                Or reach me directly at{" "}
                <a
                    href={`mailto: mkim4156@gmail.com`}
                    className="text-zinc-400 underline-offset-4 transition-colors hover:text-white hover:underline"
                >
                    mkim4156@gmail.com
                </a>
                </p>

            </div>
        </section>

    )
}