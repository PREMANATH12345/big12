import React, { useEffect, useRef } from 'react';
import { Instagram, Facebook, Linkedin, ArrowUpRight, Mail, Phone, MapPin, Send, Globe } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
    const footerRef = useRef(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".footer-stagger", {
                y: 30,
                opacity: 0,
                duration: 1,
                stagger: 0.1,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: footerRef.current,
                    start: "top 85%",
                }
            });

            // Glowing line animation
            gsap.from(".glow-line", {
                width: 0,
                duration: 1.5,
                ease: "power4.inOut",
                scrollTrigger: {
                    trigger: footerRef.current,
                    start: "top 85%",
                }
            });
        }, footerRef);

        return () => ctx.revert();
    }, []);

    return (
        <footer ref={footerRef} id="contact" className="relative pt-32 pb-12 bg-indigo text-white overflow-hidden">
            {/* Dark/Black accents for depth */}
            <div className="absolute inset-0 bg-black/10"></div>

            <div className="container mx-auto px-8 relative z-10">
                {/* Top Section: CTA */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12 mb-32">
                    <div className="footer-stagger max-w-2xl">
                        <div className="flex items-center gap-3 mb-6">
                            <span className="w-2 h-2 bg-[#00D1FF] rounded-full animate-pulse"></span>
                            <p className="text-[#00D1FF] font-black uppercase tracking-[0.4em] text-[10px]">NEXT STEP</p>
                        </div>
                        <h2 className="text-7xl md:text-8xl font-black font-heading leading-[0.85] tracking-tighter uppercase">
                            Ready to <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D1FF] to-white">Project</span> <br />
                            Growth?
                        </h2>
                    </div>

                    <div className="footer-stagger">
                        <a href="mailto:events@rxsquare.in" className="group relative inline-flex items-center gap-6 px-12 py-8 bg-white text-indigo rounded-full font-black uppercase text-sm tracking-widest overflow-hidden transition-all duration-500 hover:pr-16 hover:shadow-[0_0_50px_rgba(255,255,255,0.2)]">
                            <span className="relative z-10">Send a Brief</span>
                            <ArrowUpRight className="relative z-10 group-hover:rotate-45 transition-transform duration-500" size={24} />
                            <div className="absolute inset-0 bg-[#00D1FF] translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>
                        </a>
                    </div>
                </div>

                <div className="glow-line h-px w-full bg-gradient-to-r from-transparent via-[#00D1FF]/50 to-transparent mb-24"></div>

                {/* Main Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 mb-20 lg:mb-32">
                    {/* Brand Info */}
                    <div className="lg:col-span-5 space-y-8 lg:space-y-12">
                        <div className="footer-stagger">
                            <div className="p-4 bg-white/5 backdrop-blur-xl rounded-[1.5rem] lg:rounded-[2rem] border border-white/10 inline-block mb-6 lg:mb-8 group hover:border-[#00D1FF]/50 transition-colors duration-500">
                                <img src="/Logovariation1.PNG" alt="Logo" className="h-16 lg:h-20 w-auto object-contain" />
                            </div>
                            <p className="text-white/60 text-lg lg:text-xl font-light leading-relaxed max-w-sm">
                                Elevating brand narratives through architectural brand experiences and strategic events.
                            </p>
                        </div>

                        <div className="footer-stagger flex gap-4">
                            {[
                                { icon: <Facebook size={20} />, href: "#" },
                                { icon: <Instagram size={20} />, href: "#" },
                                { icon: <Linkedin size={20} />, href: "#" }
                            ].map((social, i) => (
                                <a key={i} href={social.href} className="w-12 h-12 lg:w-14 lg:h-14 rounded-xl lg:rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#00D1FF] hover:border-[#00D1FF] hover:text-indigo transition-all duration-500 group hover:-rotate-6">
                                    {social.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Navigation */}
                    <div className="lg:col-span-3 footer-stagger text-white">
                        <h6 className="text-[#00D1FF] font-black uppercase tracking-[0.3em] text-[10px] mb-8 lg:mb-10">Navigation</h6>
                        <ul className="space-y-4 lg:space-y-6">
                            {['Company', 'Expertise', 'Case Studies', 'Insights', 'Journal'].map((item) => (
                                <li key={item}>
                                    <a href="#" className="text-white/40 hover:text-[#00D1FF] font-bold uppercase tracking-widest text-xs flex items-center justify-between group transition-all">
                                        {item}
                                        <div className="h-px w-0 bg-[#00D1FF] group-hover:w-8 transition-all duration-500"></div>
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Detail */}
                    <div className="lg:col-span-4 footer-stagger space-y-8 lg:space-y-10">
                        <h6 className="text-[#00D1FF] font-black uppercase tracking-[0.3em] text-[10px]">Headquarters</h6>
                        <div className="space-y-6 lg:space-y-8">
                            <div className="flex gap-4 lg:gap-6">
                                <MapPin size={24} className="text-[#00D1FF] shrink-0" />
                                <p className="text-white/60 text-xs lg:text-sm font-bold uppercase tracking-widest leading-relaxed">
                                    Adyar, Chennai<br />Tamil Nadu 600020
                                </p>
                            </div>
                            <div className="flex gap-4 lg:gap-6 items-center">
                                <Mail size={24} className="text-[#00D1FF] shrink-0" />
                                <a href="mailto:events@rxsquare.in" className="text-white hover:text-[#00D1FF] text-[10px] lg:text-sm font-black tracking-widest transition-colors">EVENTS@RXSQUARE.IN</a>
                            </div>
                            <div className="flex gap-4 lg:gap-6 items-center">
                                <Phone size={24} className="text-[#00D1FF] shrink-0" />
                                <a href="tel:+91900038856" className="text-white hover:text-[#00D1FF] text-[10px] lg:text-sm font-black tracking-widest transition-colors">+91 96000 38856</a>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer Bottom */}
                <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
                    <div className="footer-stagger flex items-center gap-6">
                        <p className="text-white/20 text-[10px] uppercase tracking-[0.4em] font-black">© 2026. ALL RIGHTS RESERVED.</p>
                        <div className="w-1 h-1 bg-[#00D1FF] rounded-full"></div>
                        <div className="flex items-center gap-2 text-white/20 text-[10px] font-black tracking-widest">
                            <Globe size={12} />
                            <span>INDIA | GLOBAL</span>
                        </div>
                    </div>

                    <div className="footer-stagger flex gap-12">
                        {['Legal', 'Privacy', 'Cookies'].map((item) => (
                            <a key={item} href="#" className="text-white/20 hover:text-[#00D1FF] text-[10px] uppercase tracking-widest font-black transition-colors">
                                {item}
                            </a>
                        ))}
                    </div>

                    <div className="footer-stagger">
                        <button
                            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                            className="flex items-center gap-4 group"
                        >
                            <span className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20 group-hover:text-white transition-colors">Return Top</span>
                            <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-[#00D1FF] group-hover:border-[#00D1FF] group-hover:text-indigo transition-all duration-500">
                                <ArrowUpRight size={18} className="-rotate-45" />
                            </div>
                        </button>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
