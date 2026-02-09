import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { gsap } from 'gsap';

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = React.useRef(null);
    const overlayRef = React.useRef(null);
    const linksRef = React.useRef(null);

    useEffect(() => {
        if (isMenuOpen) {
            // Animate Overlay
            gsap.to(overlayRef.current, {
                opacity: 1,
                pointerEvents: "auto",
                duration: 0.5,
                ease: "power2.out"
            });

            // Animate Panel
            gsap.to(menuRef.current, {
                x: 0,
                duration: 0.8,
                ease: "power4.out"
            });

            // Stagger Items
            gsap.fromTo(linksRef.current.children,
                { x: 30, opacity: 0 },
                {
                    x: 0,
                    opacity: 1,
                    duration: 0.5,
                    stagger: 0.1,
                    delay: 0.2,
                    ease: "power3.out"
                }
            );
        } else {
            // Close Panel
            gsap.to(menuRef.current, {
                x: "110%",
                duration: 0.6,
                ease: "power4.in"
            });
            // Hide Overlay
            gsap.to(overlayRef.current, {
                opacity: 0,
                pointerEvents: "none",
                duration: 0.5,
                delay: 0.2,
                ease: "power2.in"
            });
        }
    }, [isMenuOpen]);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    const menuItems = [
        {
            label: "Consistency Across Every Dimension",
            chapter: "Chapter 01",
            img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
            href: "#consistency"
        },
        {
            label: "Vision & Mission Statement",
            chapter: "Chapter 02",
            img: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop",
            href: "#vision"
        },
        {
            label: "360° Empowerment Strategy",
            chapter: "Chapter 03",
            img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop",
            href: "#empowerment"
        },
        {
            label: "Authentic Cultural Richness",
            chapter: "Chapter 04",
            img: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000&auto=format&fit=crop",
            href: "#culture"
        },
        {
            label: "Built for the Ambitious",
            chapter: "Chapter 05",
            img: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop",
            href: "#clients"
        },
        {
            label: "Identity & Core Values",
            chapter: "Chapter 06",
            img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=2071&auto=format&fit=crop",
            href: "#values"
        },
        {
            label: "Target Audience & Reach",
            chapter: "Chapter 07",
            img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=1932&auto=format&fit=crop",
            href: "#audience"
        }
    ];

    return (
        <>
            <nav className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-8 md:px-16 py-8 transition-all duration-300 pointer-events-none">
                <div className="flex items-center pointer-events-auto">
                    <img src="/Logovariation1.PNG" alt="Logo" className="h-20 w-auto object-contain" />
                </div>

                <div className="pointer-events-auto">
                    <button
                        onClick={toggleMenu}
                        className="group flex items-center gap-4 py-2 pl-6 pr-2 bg-white border border-indigo/10 rounded-full shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                    >
                        <span className="text-[10px] font-bold tracking-[0.2em] text-indigo uppercase">Explore</span>
                        <div className="w-10 h-10 bg-indigo rounded-full flex items-center justify-center text-white group-hover:bg-primary transition-colors duration-300">
                            {isMenuOpen ? <X size={18} /> : <Menu size={18} />}
                        </div>
                    </button>
                </div>
            </nav>

            {/* Menu Overlay Backdrop */}
            <div
                ref={overlayRef}
                onClick={() => setIsMenuOpen(false)}
                className="fixed inset-0 bg-black/60 z-40 opacity-0 pointer-events-none backdrop-blur-sm transition-opacity"
            ></div>

            {/* Side Menu Panel */}
            <div
                ref={menuRef}
                className="fixed top-4 right-4 bottom-4 left-4 md:left-auto md:w-[480px] bg-white z-50 rounded-[2.5rem] shadow-2xl transform translate-x-[110%] flex flex-col overflow-hidden"
            >
                <div className="absolute top-8 right-8 z-10">
                    <button
                        onClick={() => setIsMenuOpen(false)}
                        className="w-10 h-10 bg-indigo rounded-full flex items-center justify-center text-white hover:bg-primary transition-colors hover:rotate-90 duration-300"
                    >
                        <X size={18} />
                    </button>
                </div>

                <div className="p-10 pt-16 overflow-y-auto h-full scrollbar-hide">
                    {/* <h2 className="text-4xl font-black font-heading text-indigo mb-12">Menu</h2> */}

                    <div ref={linksRef} className="space-y-8">
                        {menuItems.map((item, index) => (
                            <a
                                key={index}
                                href={item.href}
                                onClick={() => setIsMenuOpen(false)}
                                className="group flex items-center gap-6 p-4 -mx-4 rounded-2xl hover:bg-indigo/5 transition-colors cursor-pointer"
                            >
                                <div className="w-20 h-20 rounded-xl overflow-hidden shadow-md flex-shrink-0">
                                    <img src={item.img} alt={item.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                                        <p className="text-[10px] font-bold tracking-widest uppercase text-indigo/60">{item.chapter}</p>
                                    </div>
                                    <h3 className="text-lg font-bold font-heading text-indigo leading-tight group-hover:text-primary transition-colors">
                                        {item.label}
                                    </h3>
                                </div>
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navbar;
