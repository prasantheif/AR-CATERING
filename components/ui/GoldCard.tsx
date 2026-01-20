"use client";
import { motion } from "framer-motion";

interface GoldCardProps {
    children: React.ReactNode;
    className?: string;
    delay?: number;
}

export function GoldCard({ children, className = "", delay = 0 }: GoldCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay, ease: "easeOut" }}
            className={`glass-card p-10 rounded-xl relative overflow-hidden group hover:border-gold/60 transition-all duration-500 ${className}`}
        >
            <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent opacity-30 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold to-transparent opacity-10 group-hover:opacity-50 transition-opacity duration-500"></div>
            {children}
        </motion.div>
    );
}
