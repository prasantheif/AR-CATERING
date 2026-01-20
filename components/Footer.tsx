import Link from "next/link";
import { Facebook, Instagram, Twitter, Linkedin } from "lucide-react";

export function Footer() {
    return (
        <footer id="footer" className="bg-charcoal text-ivory/80 pt-20 pb-10">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="space-y-6">
                        <Link href="/" className="text-3xl font-cinzel font-bold text-ivory">
                            AR <span className="text-gold">CATERING</span>
                        </Link>
                        <p className="font-light text-sm leading-relaxed max-w-xs">
                            Redefining the royal Biryani experience with modern franchising excellence. Join us in our journey of flavor and fortune.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="hover:text-gold transition-colors"><Facebook size={20} /></a>
                            <a href="https://www.instagram.com/ar.catering_dindigul/" className="hover:text-gold transition-colors"><Instagram size={20} /></a>
                            <a href="#" className="hover:text-gold transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="hover:text-gold transition-colors"><Linkedin size={20} /></a>
                        </div>
                    </div>

                    <div>
                        <h4 className="text-gold uppercase tracking-widest font-bold text-sm mb-6">Quick Links</h4>
                        <ul className="space-y-3 text-sm font-light">
                            <li><Link href="#models" className="hover:text-gold transition-colors">Franchise Models</Link></li>
                            <li><Link href="#why-us" className="hover:text-gold transition-colors">Why Partner With Us</Link></li>
                            <li><Link href="#contact" className="hover:text-gold transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-gold uppercase tracking-widest font-bold text-sm mb-6">Contact</h4>
                        <ul className="space-y-3 text-sm font-light">
                            <li>+91 96003 95978</li>
                            <li>franchise@arcatering.com</li>
                            <li>Corporate Office: <br /> Dindigul, Tamil Nadu, India</li>
                        </ul>
                    </div>


                </div>

                <div className="border-t border-ivory/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-light tracking-wider">
                    <p>&copy; {new Date().getFullYear()} AR Catering. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-gold">Privacy Policy</a>
                        <a href="#" className="hover:text-gold">Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
