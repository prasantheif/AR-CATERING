"use client";

import { motion } from "framer-motion";
import { Crown, GraduationCap, ChefHat } from "lucide-react";
import Image from "next/image";

const SpiceMortar = ({ ...props }: React.ComponentProps<"svg">) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
    >
        <path d="M16 8 12 2 8 8" />
        <path d="M4 10h16" />
        <path d="M4 10a8 8 0 0 0 16 0" />
        <path d="M12 10v5" />
    </svg>
);

const pillars = [
    {
        icon: Crown,
        title1: "18+",
        title2: "Years of Heritage",
        subtitle: "",
        isHeritage: true, // Special flag for 18+ styling
    },
    {
        icon: GraduationCap,
        title1: "Practical Training",
        title2: "Academy",
        subtitle: "Zero-gap operational readiness.",
    },
    {
        icon: ChefHat,
        title1: "The Sovereign",
        title2: "Kitchen Suite",
        subtitle: "Full-stack equipment provision.",
    },
    {
        icon: SpiceMortar,
        title1: "Proprietary",
        title2: "Spice Alchemy",
        subtitle: "Flavour consistency with minimum effort.",
    },
];

import { SectionHeader } from "./SectionHeader";

export function TrustPillars() {
    return (
        <section id="why-us" className="relative py-24 px-4 overflow-hidden bg-ivory">
            {/* Background Texture with Overlay */}
            <div className="absolute inset-0 z-0 opacity-30 mix-blend-multiply">
                <Image
                    src="/marble-texture.png"
                    alt="Marble Texture"
                    fill
                    className="object-cover"
                    priority
                />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto">
                <SectionHeader title="Why Partner with Us" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {pillars.map((pillar, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.15, duration: 0.6 }}
                            viewport={{ once: true }}
                            className="group relative bg-ivory border border-gold p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-500 ease-out hover:-translate-y-2 flex flex-col items-center justify-between"
                        >
                            {/* Top Accent - optional, but user asked for "Deep Red accent line under each heading" later. 
                  Let's focus on the card style first. 
              */}

                            <div className="flex flex-col items-center w-full">
                                {/* Icon Container */}
                                <div className="mb-6 w-16 h-16 rounded-full border border-gold/40 flex items-center justify-center bg-white/60 backdrop-blur-sm group-hover:bg-gold/10 transition-colors duration-500">
                                    <pillar.icon className="w-8 h-8 text-gold" strokeWidth={1.2} />
                                </div>

                                {/* Content */}
                                <div className="min-h-[120px] flex flex-col items-center justify-center">
                                    {pillar.isHeritage ? (
                                        <>
                                            <span className="font-serif text-6xl text-gold leading-none mb-2 block">
                                                {pillar.title1}
                                            </span>
                                            <h3 className="font-cinzel text-lg font-bold text-charcoal tracking-wide uppercase">
                                                {pillar.title2}
                                            </h3>
                                        </>
                                    ) : (
                                        <h3 className="font-cinzel text-xl font-bold text-charcoal tracking-wide leading-tight">
                                            <span className="block">{pillar.title1}</span>
                                            <span className="block">{pillar.title2}</span>
                                        </h3>
                                    )}
                                </div>

                                {/* Deep Red Accent Line */}
                                <div className="w-16 h-[2px] bg-crimson my-5 transform origin-center group-hover:scale-x-150 transition-transform duration-500"></div>

                                {/* Subtitle / Description */}
                                {pillar.subtitle && (
                                    <p className="font-sans text-charcoal/80 text-sm font-medium leading-relaxed max-w-[200px]">
                                        {pillar.subtitle}
                                    </p>
                                )}

                                {pillar.isHeritage && (
                                    // Description for Heritage wasn't explicitly text, but "Focus with 18+"... 
                                    // Let's add a small text if needed or just leave as is. 
                                    // The prompt says "Focus on the 18+...". 
                                    // I'll leave the subtitle empty as per loop unless I want to add one. 
                                    // Actually, "Pillar 1: 18+ Years of Heritage." is the content.
                                    null
                                )}
                            </div>

                            {/* Hover Effect Gradient Border or cleaner */}
                            <div className="absolute inset-0 border border-gold opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none ring-1 ring-gold/20"></div>

                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
