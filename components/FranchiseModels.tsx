import { SectionHeader } from "./SectionHeader";
import { GoldCard } from "./ui/GoldCard";
import { Coffee, Star, Gem, Crown } from "lucide-react";

const tiers = [
    {
        name: "THE EXPRESS",
        capacity: "15 Seats | Self-Service | Takeaway Focused",
        profile: "Ideal for first-time entrepreneurs seeking a high-turnover, low-overhead luxury entry point.",
        design: "Compact Ivory marble-finish counters with Gold trim.",
        icon: Coffee,
    },
    {
        name: "THE STANDARD",
        capacity: "20–30 Seats | Hybrid Service",
        profile: "Designed for steady growth and community presence.",
        design: "Intimate dining atmosphere with signature Red velvet accents.",
        icon: Star,
    },
    {
        name: "THE SIGNATURE",
        capacity: "30–40 Seats | Recommended for Industry Experienced Partners",
        profile: "A premium dining experience focusing on service excellence and brand depth.",
        design: "Elaborate Gold wall-filigree and bespoke lighting.",
        icon: Gem,
    },
    {
        name: "THE PREMIUM",
        capacity: "50+ Seats | Full Fine-Dining Experience",
        profile: "Our flagship palatial model for visionary investors.",
        design: "Double-height ceilings (where possible), Ivory pillars, and Red carpet entrances.",
        icon: Crown,
    }
];

export function FranchiseModels() {
    return (
        <section id="models" className="py-24 px-6 bg-ivory relative">
            <div className="container mx-auto">
                <SectionHeader title="Select Your Empire" subtitle="Tailored franchise models designed for diverse market needs and investment appetites." />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {tiers.map((tier, index) => (
                        <GoldCard key={index} delay={index * 0.1} className="flex flex-col h-full border-t-4 border-t-gold hover:-translate-y-2">
                            <div className="mb-6">
                                <tier.icon className="w-12 h-12 text-gold mb-4" strokeWidth={1} />
                                <h3 className="text-2xl font-serif font-bold text-charcoal mb-2">{tier.name}</h3>
                                <span className="text-gold text-xs tracking-widest font-bold uppercase block mb-4">{tier.capacity}</span>
                            </div>

                            <div className="space-y-6 flex-grow">
                                <div>
                                    <h4 className="text-sm font-bold text-charcoal uppercase tracking-wider mb-2">Profile</h4>
                                    <p className="text-gray-600 font-light text-sm leading-relaxed">
                                        {tier.profile}
                                    </p>
                                </div>
                                <div>
                                    <h4 className="text-sm font-bold text-charcoal uppercase tracking-wider mb-2">Design</h4>
                                    <p className="text-gray-600 font-light text-sm leading-relaxed">
                                        {tier.design}
                                    </p>
                                </div>
                            </div>

                            <button className="w-full mt-8 py-3 border border-charcoal/20 text-charcoal uppercase text-xs tracking-widest hover:bg-gold hover:text-white hover:border-gold transition-all duration-300">
                                View Details
                            </button>
                        </GoldCard>
                    ))}
                </div>
            </div>
        </section>
    )
}
