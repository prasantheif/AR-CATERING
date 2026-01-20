"use client";
import { motion } from "framer-motion";

interface SectionHeaderProps {
    title: string;
    subtitle?: string;
    centered?: boolean;
}

export function SectionHeader({ title, subtitle, centered = true }: SectionHeaderProps) {
    return (
        <div className={`mb-16 ${centered ? "text-center" : "text-left"}`}>
            <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="text-4xl md:text-6xl font-serif text-charcoal mb-6 relative inline-block"
            >
                {title}
            </motion.h2>
            {subtitle && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className={`flex flex-col ${centered ? "items-center" : "items-start"} gap-4`}
                >
                    <div className="w-24 h-1 bg-gradient-to-r from-gold to-gold-light rounded-full"></div>
                    <p className="text-lg md:text-xl text-gray-600 font-light max-w-3xl leading-relaxed">
                        {subtitle}
                    </p>
                </motion.div>
            )}
        </div>
    );
}
