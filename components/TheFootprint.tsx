"use client";
import { motion } from "framer-motion";
import { SectionHeader } from "./SectionHeader";
import { Crown, Sparkles } from "lucide-react";
import Image from "next/image";

interface Location {
    id: string;
    name: string;
    sub: string;
    status: "OPERATIONAL" | "COMING SOON";
    content: string;
    image: string;
    colSpan: string;
}

const locations: Location[] = [
    {
        id: "trichy",
        name: "Trichy",
        sub: "The Growing City",
        status: "OPERATIONAL",
        content: "Our established landmark of taste. Experience the authentic Dindigul legacy in full glory.",
        image: "/trichy.png",
        colSpan: "md:col-span-2",
    },
    {
        id: "oddanchatram",
        name: "Oddanchatram",
        sub: "The Flagship",
        status: "OPERATIONAL",
        content: "Our established landmark of taste. Experience the authentic Dindigul legacy in full glory.",
        // Using trichy image as valid placeholder since generation failed, 
        // realistically would be a different image
        image: "/trichy.png",
        colSpan: "md:col-span-2",
    },
    {
        id: "coimbatore",
        name: "Coimbatore",
        sub: "The Metro Jewel",
        status: "COMING SOON",
        content: "Bringing the royal Seeraga Samba experience to the Manchester of South India.",
        image: "/coimbatore.png",
        colSpan: "md:col-span-2",
    },
    {
        id: "chennai",
        name: "Chennai",
        sub: "The Capital Crown",
        status: "COMING SOON",
        content: "A grand entrance into the heart of the capital. Our flagship metropolitan experience awaits.",
        image: "/chennai.png",
        colSpan: "md:col-span-1",
    },
    {
        id: "pollachi",
        name: "Pollachi",
        sub: "The Heritage Gateway",
        status: "COMING SOON",
        content: "Extending our heritage to the lush landscapes of Pollachi.",
        image: "/pollachi.png",
        colSpan: "md:col-span-1",
    },
];

export function TheFootprint() {
    return (
        <section className="py-24 relative bg-[var(--color-ivory)] overflow-hidden">
            {/* Background Texture */}
            <div
                className="absolute inset-0 z-0 opacity-5 pointer-events-none mix-blend-multiply"
                style={{
                    backgroundImage: "url('/south-india-map.png')",
                    backgroundSize: '400px',
                    backgroundRepeat: 'repeat'
                }}
            ></div>

            <div className="container mx-auto px-4 relative z-10">
                <SectionHeader
                    title="The Footprint"
                    subtitle="Our journey of taste across the landscapes of Tamil Nadu"
                />

                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[350px]">
                    {locations.map((loc, index) => (
                        <LocationCard key={loc.id} location={loc} index={index} />
                    ))}
                </div>
            </div>
        </section>
    );
}

function LocationCard({ location, index }: { location: Location, index: number }) {
    const isOperational = location.status === "OPERATIONAL";

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.7, ease: "easeOut" }}
            className={`relative rounded-2xl overflow-hidden group ${location.colSpan} border border-gold/30 shadow-xl hover:shadow-2xl transition-all duration-500`}
        >
            {/* Background Image */}
            <div className="absolute inset-0 bg-charcoal">
                <Image
                    src={location.image}
                    alt={location.name}
                    fill
                    className={`object-cover transition-transform duration-1000 group-hover:scale-110 ${isOperational ? 'opacity-60' : 'opacity-40'}`}
                />

                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t ${isOperational
                        ? 'from-crimson/95 via-crimson/50 to-transparent mix-blend-multiply'
                        : 'from-charcoal/95 via-charcoal/60 to-charcoal/20'
                    }`}></div>

                {/* Additional Texture Overlay for Operational to make it "Deep Crimson" rich */}
                {isOperational && <div className="absolute inset-0 bg-crimson/30 mix-blend-overlay"></div>}
            </div>

            {/* Content Container */}
            <div className="absolute inset-0 p-8 flex flex-col justify-end text-ivory h-full">

                {/* Top Right Icon */}
                <div className="absolute top-6 right-6 z-20">
                    {isOperational ? (
                        <div className="w-12 h-12 bg-gold/20 backdrop-blur-md rounded-full flex items-center justify-center border border-gold text-gold shadow-[0_0_15px_rgba(212,175,55,0.3)]">
                            <Crown size={24} fill="currentColor" />
                        </div>
                    ) : (
                        <div className="w-12 h-12 bg-ivory/10 backdrop-blur-md rounded-full flex items-center justify-center border border-ivory/30 text-gold-light">
                            <Sparkles size={24} className="animate-pulse" />
                        </div>
                    )}
                </div>

                {/* Status Badge */}
                <div className="mb-auto pt-2">
                    <span className={`inline-block px-4 py-1.5 rounded-full text-xs font-bold tracking-widest shadow-lg backdrop-blur-sm ${isOperational
                            ? 'bg-crimson text-gold border border-gold'
                            : 'bg-transparent text-ivory border border-gold'
                        }`}>
                        {location.status}
                    </span>
                </div>

                {/* Text Content */}
                <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="text-gold-light text-xs font-bold uppercase tracking-[0.2em] mb-2">{location.sub}</p>
                    <h3 className="text-3xl md:text-4xl font-serif text-ivory mb-4 drop-shadow-md">{location.name}</h3>
                    <div className="w-12 h-1 bg-gold rounded-full mb-4"></div>
                    <p className="text-ivory/90 leading-relaxed font-light text-sm md:text-base opacity-90 group-hover:opacity-100 transition-opacity">
                        {location.content}
                    </p>
                </div>
            </div>
        </motion.div>
    );
}
