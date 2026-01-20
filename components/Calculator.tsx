"use client";
import { useState } from "react";
import { SectionHeader } from "./SectionHeader";
import { GoldCard } from "./ui/GoldCard";

export function Calculator() {
    const [sqFrames, setSqFrames] = useState(1000);
    const [cityTier, setCityTier] = useState(1);

    const revenuePerSqFt = cityTier === 1 ? 2500 : 1800; // Simplified logic
    const monthlyRevenue = sqFrames * revenuePerSqFt;
    const profitMargin = 0.25; // 25%
    const monthlyProfit = monthlyRevenue * profitMargin;

    return (
        <section id="calculator" className="py-24 px-6 bg-ivory bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gold/10 via-ivory to-ivory">
            <div className="container mx-auto">
                <SectionHeader title="Calculate Your ROI" subtitle="Estimate your potential earnings based on your space and location." />

                <GoldCard className="max-w-4xl mx-auto !p-8 md:!p-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                        <div className="space-y-8">
                            <div>
                                <label className="block text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">Space Available (Sq Ft)</label>
                                <input
                                    type="range"
                                    min="800"
                                    max="5000"
                                    step="100"
                                    value={sqFrames}
                                    onChange={(e) => setSqFrames(parseInt(e.target.value))}
                                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-gold"
                                />
                                <div className="mt-2 text-2xl font-serif text-charcoal">{sqFrames} <span className="text-sm font-sans text-gray-400">sq ft</span></div>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">City Tier</label>
                                <div className="flex gap-4">
                                    {[1, 2, 3].map((tier) => (
                                        <button
                                            key={tier}
                                            onClick={() => setCityTier(tier)}
                                            className={`flex-1 py-3 border rounded text-sm transition-all ${cityTier === tier ? 'bg-charcoal text-white border-charcoal' : 'border-gray-300 text-gray-500 hover:border-gold'}`}
                                        >
                                            Tier {tier}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="bg-charcoal text-ivory p-8 rounded-lg flex flex-col justify-center space-y-6 relative overflow-hidden shadow-2xl">
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <h1 className="text-9xl font-serif text-white">₹</h1>
                            </div>
                            <div>
                                <div className="text-gray-400 text-sm uppercase tracking-widest mb-1">Projected Monthly Revenue</div>
                                <div className="text-3xl md:text-4xl font-serif text-gold">₹ {(monthlyRevenue / 100000).toFixed(2)} Lakhs</div>
                            </div>
                            <div>
                                <div className="text-gray-400 text-sm uppercase tracking-widest mb-1">Estimated Monthly Profit</div>
                                <div className="text-2xl md:text-3xl font-serif text-white">₹ {(monthlyProfit / 100000).toFixed(2)} Lakhs</div>
                            </div>
                            <div className="text-xs text-gray-500 mt-4">*Estimates based on average performance. Actual figures may vary.</div>
                        </div>
                    </div>
                </GoldCard>
            </div>
        </section>
    );
}
