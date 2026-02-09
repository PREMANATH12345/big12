import React, { useRef, useEffect } from 'react';
import { LayoutGrid, Mic2, Rocket, Palette, Globe, Target } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Empowerment = () => {
    const triggerRef = useRef(null);
    const sectionRef = useRef(null);

    const items = [
        {
            icon: <LayoutGrid className="w-8 h-8" />,
            title: "CORPORATES",
            desc: "360° Brand & Event Solutions",
            number: "01",
            video: "/corporate-learning-animation-gif-download-9049480.mp4"
        },
        {
            icon: <Mic2 className="w-8 h-8" />,
            title: "LIVE EVENTS",
            desc: "Awards, Festivals & Concerts",
            number: "02",
            video: "/microphone-animation-gif-download-14057268.mp4"
        },
        {
            icon: <Rocket className="w-8 h-8" />,
            title: "BRANDING",
            desc: "Evolution of identity and impact",
            number: "03",
            video: "/branding-animation-gif-download-12611742.mp4"
        },
        {
            icon: <Palette className="w-8 h-8" />,
            title: "PRIVATE",
            desc: "Weddings & exclusive celebrations",
            number: "04",
            video: "/couple-on-dinner-date-animation-gif-download-11682565.mp4"
        },
        {
            icon: <Globe className="w-8 h-8" />,
            title: "TALENT",
            desc: "High-level artist management",
            number: "05",
            video: "/recruitment-target-animation-gif-download-11930967.mp4"
        },
        {
            icon: <Target className="w-8 h-8" />,
            title: "STARTUPS",
            desc: "Launch strategy & growth",
            number: "06",
            video: "/man-working-on-bitcoin-startup-animation-gif-download-13769890.mp4"
        }
    ];

    useEffect(() => {
        const section = sectionRef.current;
        const trigger = triggerRef.current;

        if (!section || !trigger) return;

        let horizontalScrollLength = section.scrollWidth - window.innerWidth;

        const refresh = () => {
            horizontalScrollLength = section.scrollWidth - window.innerWidth;
        };

        refresh();
        window.addEventListener('resize', refresh);

        const tween = gsap.to(section, {
            x: () => -horizontalScrollLength,
            ease: "none",
            scrollTrigger: {
                trigger: trigger,
                start: "top top",
                end: () => `+=${horizontalScrollLength + 600}`,
                pin: true,
                scrub: 1,
                invalidateOnRefresh: true,
                anticipatePin: 1
            }
        });

        return () => {
            tween.kill();
            window.removeEventListener('resize', refresh);
            ScrollTrigger.getAll().forEach(t => {
                if (t.trigger === trigger) t.kill();
            });
        };
    }, []);

    return (
        <section ref={triggerRef} className="overflow-hidden bg-white relative">
            <div className="container mx-auto pt-24 lg:pt-20 px-6 md:px-8 text-center space-y-4 mb-12 lg:mb-20 absolute top-0 left-0 right-0 z-10 w-full h-auto">
                <p className="text-primary font-bold tracking-[0.4em] uppercase text-[10px] md:text-xs">SERVICES</p>
                <h2 className="text-3xl md:text-5xl font-black font-heading uppercase text-indigo leading-tight">
                    360° Empowerment
                </h2>
                <p className="text-indigo/60 text-[10px] md:text-sm max-w-xl mx-auto px-4">
                    Strategic interventions across every dimension of your brand's existence.
                </p>
            </div>

            <div className="h-screen w-full flex items-center">
                <div ref={sectionRef} className="flex flex-nowrap gap-8 md:gap-12 pl-[5vw] md:pl-[10vw] pr-[20vw] pt-48 lg:pt-32">
                    {items.map((item, index) => (
                        <div
                            key={index}
                            className="relative w-[85vw] md:w-[45vw] lg:w-[35vw] flex-shrink-0 bg-white rounded-[3rem] border border-indigo/10 card-curvy flex flex-col justify-between h-[65vh] overflow-hidden shadow-xl"
                        >
                            {/* Video Background - FULL COLOR, NO HOVER */}
                            <div className="absolute inset-0 h-full w-full z-0">
                                <video
                                    src={item.video}
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    className="w-full h-full object-cover"
                                />
                                {/* Bottom vignette for text readability */}
                                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/20 to-transparent opacity-80"></div>
                            </div>

                            <div className="relative z-10 p-12 h-full flex flex-col justify-between">
                                <div className="flex justify-between items-start">
                                    <div className="p-4 bg-white/90 backdrop-blur-sm rounded-2xl text-primary shadow-sm border border-indigo/5">
                                        {item.icon}
                                    </div>
                                    <span className="text-indigo/10 text-6xl font-black font-heading pointer-events-none select-none">
                                        {item.number}
                                    </span>
                                </div>

                                <div className="space-y-4 text-left">
                                    <h3 className="text-3xl font-black uppercase tracking-tight text-indigo font-heading mb-4 drop-shadow-sm">
                                        {item.title}
                                    </h3>
                                    <p className="text-indigo/90 text-lg leading-relaxed font-bold bg-white/40 inline-block px-2 rounded">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Empowerment;
