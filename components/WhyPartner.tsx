"use client";
import { SectionHeader } from "./SectionHeader";
import { motion } from "framer-motion";
import { ChefHat, TrendingUp, Globe } from "lucide-react";

const features = [
    {
        title: "Centralized Kitchens",
        description: "Our state-of-the-art master kitchens ensure consistent taste across every outlet. Zero dependency on skilled chefs at your location.",
        icon: ChefHat,
        image: "https://images.unsplash.com/photo-1577106263724-2c8e03bfe9cf?q=80&w=2662&auto=format&fit=crop"
    },
    {
        title: "Supply Chain AI",
        description: "Inventory managed by our proprietary algorithms. We predict demand, reduce wastage, and maximize your profit margins automatically.",
        icon: TrendingUp,
        image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2832&auto=format&fit=crop"
    },
    {
        title: "National Branding",
        description: "Benefit from our multi-crore marketing campaigns. We handle the brand building while you focus on local execution and customer delight.",
        icon: Globe,
        image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=2670&auto=format&fit=crop"
    }
];

export function WhyPartner() {
    return (
        <section id="why-us" className="py-24 px-6 bg-white overflow-hidden">
            <div className="container mx-auto">
                <SectionHeader title="Tech-Enabled Tradition" subtitle="We combine centuries-old recipes with cutting-edge technology to deliver scalable success." />

                <div className="space-y-24">
                    {features.map((feature, i) => (
                        <div key={i} className={`flex flex-col md:flex-row items-center gap-12 lg:gap-24 ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                            <motion.div
                                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8 }}
                                className="flex-1 w-full"
                            >
                                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg shadow-2xl shadow-gold/10 group">
                                    <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500 z-10 transition-all"></div>
                                    <img src={feature.image} alt={feature.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />

                                    <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-gold flex items-center justify-center rounded-lg shadow-lg hidden md:flex z-20">
                                        <feature.icon className="text-white w-10 h-10" />
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: i % 2 === 0 ? 50 : -50 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className="flex-1 space-y-6"
                            >
                                <div className="text-gold font-bold tracking-widest uppercase text-sm">0{i + 1}</div>
                                <h3 className="text-3xl md:text-4xl font-serif text-charcoal">{feature.title}</h3>
                                <p className="text-gray-600 text-lg leading-relaxed font-light">{feature.description}</p>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
