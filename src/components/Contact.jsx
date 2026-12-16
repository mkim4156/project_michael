"use client"

import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import emailjs from '@emailjs/browser';
import { Send, CheckCircle, AlertCircle } from "lucide-react";

const FORM_STATUS = {
    IDLE: "idle",
    SENDING: "sending",
    SUCCESS: "success",
    ERRPR: "error"
}

export default function Contact(){
    const formRef = useRef(null);
    const [status, setStatus] = useState(FORM_STATUS.IDLE);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!formRef.current) return;

        const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
        const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
        const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey){
            setStatus(FORM_STATUS.ERROR);
            console.log("Email has not been sent, one or more id(s) is invalid")
            return;
        }

        setStatus(FORM_STATUS.SENDING);
        try{
            await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
            setStatus(FORM_STATUS.SUCCESS);
            console.log("Email has sent successfully")
            formRef.current.reset();
        } catch {
            console.log("Email has not been sent")
            setStatus(FORM_STATUS.ERROR);
        }
    };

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

                <motion.form
                    ref={formRef}
                    onSubmit={handleSubmit}
                    initial={{ y: 30, opacity: 0}}
                    whileInView={{ y: 0, opacity: 1}}
                    viewport={{ once: true, margin: "-60px"}}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="glass mx-auto max-w-xl space-y-5 rounded-3xl p-8 md:p-10"  
                >
                    <div>
                        <label htmlFor="from_name" className="mb-2 block text-sm font-medium text-zinc-400">
                            Name
                        </label>
                        <input
                            type="text"
                            id='from_name'
                            name='from_name'
                            required
                            placeholder='Your name'
                            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors focus:border-white/25 focus:bg-white/[0.07]"
                        />
                    </div>
                    <div>
                        <label htmlFor="reply_to" className="mb-2 block text-sm font-medium text-zinc-400">
                            Email
                        </label>
                        <input
                            type="email"
                            id='reply_to'
                            name='reply_to'
                            required
                            placeholder='your@email.com'
                            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors focus:border-white/25 focus:bg-white/[0.07]"
                        />
                    </div>
                    <div>
                        <label htmlFor="message" className="mb-2 block text-sm font-medium text-zinc-400">
                            Message
                        </label>
                        <textarea
                            id='message'
                            name='message'
                            required
                            rows={5}
                            placeholder="What's on your mind"
                            className="w-full resize-none rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-zinc-600 outline-none transition-colors focus:border-white/25 focus:bg-white/[0.07]"
                        />
                    </div>

                    <button
                        type='submit'
                        disabled={status === "sending"}
                        className="flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3.5 text-sm font-semibold text-zinc-950 transition-all hover:scale-[1.02] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {status === "sending" ? (
                        "Sending..."
                        ) : (
                        <>
                            <Send size={16} />
                            Send Message
                        </>
                        )}
                    </button>

                    {status === "success" && (
                        <motion.p
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center justify-center gap-2 text-sm text-emerald-400"
                        >
                        <CheckCircle size={16} />
                        Message sent! I&apos;ll be in touch soon.
                        </motion.p>
                    )}

                    {status === "error" && (
                        <motion.p
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-center justify-center gap-2 text-sm text-red-400"
                        >
                        <AlertCircle size={16} />
                        Something went wrong. Check your EmailJS config in .env.local
                        </motion.p>
                    )}
                </motion.form>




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