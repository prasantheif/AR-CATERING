import { SectionHeader } from "./SectionHeader";
import { Button } from "./ui/Button";

export function LeadForm() {
    return (
        <section id="contact" className="py-24 px-6 bg-white">
            <div className="container mx-auto max-w-3xl">
                <SectionHeader title="Begin Your Journey" subtitle="Take the first step towards owning a piece of the legacy." centered />

                <form className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-charcoal uppercase tracking-widest pl-1">Full Name</label>
                            <input type="text" className="w-full p-4 bg-ivory border-b-2 border-gray-200 focus:border-gold outline-none transition-colors rounded-t-lg" placeholder="John Doe" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-charcoal uppercase tracking-widest pl-1">Phone Number</label>
                            <input type="tel" className="w-full p-4 bg-ivory border-b-2 border-gray-200 focus:border-gold outline-none transition-colors rounded-t-lg" placeholder="+91 98765 43210" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-charcoal uppercase tracking-widest pl-1">Email Address</label>
                        <input type="email" className="w-full p-4 bg-ivory border-b-2 border-gray-200 focus:border-gold outline-none transition-colors rounded-t-lg" placeholder="john@example.com" />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-charcoal uppercase tracking-widest pl-1">City</label>
                            <input type="text" className="w-full p-4 bg-ivory border-b-2 border-gray-200 focus:border-gold outline-none transition-colors rounded-t-lg" placeholder="Mumbai" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-charcoal uppercase tracking-widest pl-1">Investment Budget</label>
                            <select className="w-full p-4 bg-ivory border-b-2 border-gray-200 focus:border-gold outline-none transition-colors rounded-t-lg text-gray-700">
                                <option>₹15L - ₹20L</option>
                                <option>₹20L - ₹45L</option>
                                <option>₹45L - ₹60L</option>
                                <option>₹1 Cr+</option>
                            </select>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-bold text-charcoal uppercase tracking-widest pl-1">Experience in F&B?</label>
                        <select className="w-full p-4 bg-ivory border-b-2 border-gray-200 focus:border-gold outline-none transition-colors rounded-t-lg text-gray-700">
                            <option>No, I am new to this.</option>
                            <option>Yes, I own other restaurants.</option>
                            <option>Yes, I have managed a franchise.</option>
                        </select>
                    </div>

                    <div className="pt-8 text-center">
                        <Button variant="crimson" className="w-full md:w-auto px-12 py-4 text-base shadow-xl shadow-crimson/20">
                            Request Franchise Brochure
                        </Button>
                    </div>
                </form>
            </div>
        </section>
    );
}
