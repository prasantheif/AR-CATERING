"use client";
import { Button } from "./ui/Button";
import { motion } from "framer-motion";

export function Hero() {
    return (
        <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden">
            {/* Background - Simulating cinematic feel */}
            <div className="absolute inset-0 bg-charcoal">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1589302168068-964664d93dc0?q=80&w=2574&auto=format&fit=crop')] bg-cover bg-center opacity-60 scale-105 animate-[pulse_10s_ease-in-out_infinite]"></div>
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-ivory"></div>
            </div>

            <div className="relative z-10 container mx-auto px-6 text-center">
                <motion.span
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-gold tracking-[0.3em] uppercase text-sm md:text-base font-bold mb-4 block"
                >
                    Est. 2007 • Dindigul AR CATERING
                </motion.span>

                <motion.h1
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="text-5xl md:text-8xl font-serif text-ivory mb-6 leading-tight"
                >
                    A Legacy of Flavour. <br />
                    <span className="text-gold italic">A Future of Fortune.</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 0.4 }}
                    className="text-lg md:text-xl text-gray-200 mb-10 max-w-2xl mx-auto font-light"
                >
                    Join India's fastest-growing premium Biryani franchise network.
                    Experience high ROI with our automated kitchens and royal branding.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col md:flex-row gap-4 justify-center"
                >
                    <Button variant="gold" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                        Become a Partner
                    </Button>
                    <Button variant="outline" className="border-ivory text-ivory hover:bg-ivory hover:text-charcoal" onClick={() => document.getElementById('footer')?.scrollIntoView({ behavior: 'smooth' })}>
                        Call for Enquiries
                    </Button>
                </motion.div>
            </div>
        </section>
    );
}
