"use client";
import { ButtonHTMLAttributes, ReactNode } from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { motion } from "framer-motion";

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "gold" | "crimson" | "outline";
    children: ReactNode;
    className?: string;
}

export function Button({ variant = "gold", children, className, ...props }: ButtonProps) {
    const baseStyles = "px-8 py-3 rounded text-sm font-bold tracking-widest uppercase transition-all duration-300 font-sans disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        gold: "bg-gold text-white hover:bg-gold-dark hover:shadow-lg hover:shadow-gold/30",
        crimson: "bg-crimson text-white hover:bg-red-900 hover:shadow-lg hover:shadow-crimson/30",
        outline: "border border-gold text-gold hover:bg-gold hover:text-white",
    };

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={cn(baseStyles, variants[variant], className)}
            {...props as any}
        >
            {children}
        </motion.button>
    );
}
