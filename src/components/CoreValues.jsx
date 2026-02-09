import React, { useState, useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';
import { Flip } from 'gsap/all';
import { Sparkles, History } from 'lucide-react';

gsap.registerPlugin(Flip);

const CoreValues = () => {
    const [values, setValues] = useState([
        {
            id: 'v1',
            title: "CONSISTENCY",
            desc: "Every detail matters, every time.",
            number: "01",
            video: "/consistency-animation-gif-download-12536024.mp4"
        },
        {
            id: 'v2',
            title: "CREATIVITY",
            desc: "Innovation is our standard language.",
            number: "02",
            video: "/creativity-animation-gif-download-11287292.mp4"
        },
        {
            id: 'v3',
            title: "EXCELLENCE",
            desc: "We don't settle for good enough.",
            number: "03",
            video: "/excellence-animation-gif-download-11777138.mp4"
        },
        {
            id: 'v4',
            title: "COLLABORATION",
            desc: "Together we build greater things.",
            number: "04",
            video: "/collaboration-animation-gif-download-8772269.mp4"
        },
        {
            id: 'v5',
            title: "INNOVATION",
            desc: "Future-proofing your brand today.",
            number: "05",
            video: "/innovation-animation-gif-download-5273206.mp4"
        },
    ]);

    const sliderRef = useRef(null);
    const flipState = useRef(null);
    const isAnimating = useRef(false);

    const handleNext = () => {
        if (isAnimating.current) return;
        isAnimating.current = true;

        flipState.current = Flip.getState(".value-card");

        setValues((current) => {
            const next = [...current];
            const topCard = next.pop();
            next.unshift(topCard);
            return next;
        });
    };

    useLayoutEffect(() => {
        if (!flipState.current) return;

        Flip.from(flipState.current, {
            targets: ".value-card",
            duration: 0.8,
            ease: "power3.inOut",
            absolute: true,
            onComplete: () => {
                isAnimating.current = false;
                flipState.current = null;
            }
        });
    }, [values]);

    return (
        <section className="py-20 lg:py-32 px-6 lg:px-8 bg-white overflow-hidden min-h-screen flex items-center bg-white relative">
            <div className="absolute top-0 right-0 w-[40%] h-full bg-indigo/[0.02] -skew-x-12 transform origin-top translate-x-32 hidden lg:block"></div>

            <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">
                <div className="space-y-8 lg:space-y-12 text-center lg:text-left">
                    <div className="space-y-4 lg:space-y-6">
                        <div className="flex items-center justify-center lg:justify-start gap-4">
                            <p className="text-primary font-bold tracking-[0.4em] uppercase text-[10px]">IDENTITY</p>
                            <div className="h-px w-10 bg-primary/30"></div>
                        </div>

                        <h2 className="text-5xl md:text-8xl font-black font-heading leading-tight lg:leading-[0.9] tracking-tighter uppercase text-indigo italic">
                            Core <br /><span className="text-primary not-italic">Values.</span>
                        </h2>

                        <p className="text-indigo/60 max-w-lg mx-auto lg:mx-0 leading-relaxed text-lg lg:text-xl font-light">
                            Experience our philosophy in motion. Click the cards to explore the principles that drive our success.
                        </p>
                    </div>

                    <button
                        onClick={handleNext}
                        className="group mx-auto lg:mx-0 flex items-center gap-4 px-8 lg:px-10 py-4 lg:py-5 bg-indigo text-white rounded-full font-black uppercase text-[10px] tracking-[0.2em] hover:bg-primary transition-all shadow-2xl hover:shadow-primary/30 active:scale-95"
                    >
                        <span>NEXT VALUE</span>
                        <Sparkles size={14} className="group-hover:rotate-12 transition-transform" />
                    </button>
                </div>

                <div className="relative h-[450px] md:h-[650px] flex items-center justify-center lg:justify-end lg:pr-8">
                    <div
                        ref={sliderRef}
                        className="relative w-full max-w-[280px] md:max-w-[360px] h-[400px] md:h-[500px]"
                        onClick={handleNext}
                    >
                        {values.map((val, i) => {
                            const stackIndex = values.length - 1 - i;
                            const offset = stackIndex * 12; // Slightly smaller offset
                            const scale = 1 - stackIndex * 0.05;
                            const opacity = 1 - stackIndex * 0.2;

                            return (
                                <div
                                    key={val.id}
                                    className={`value-card absolute inset-0 w-full h-full rounded-[2.5rem] md:rounded-[3.5rem] border border-indigo/10 shadow-2xl overflow-hidden cursor-pointer bg-white group hover:border-primary/30 transition-colors duration-500`}
                                    style={{
                                        zIndex: i,
                                        transform: `translate(${offset}px, ${-offset}px) scale(${scale})`,
                                        opacity: opacity > 0 ? opacity : 0,
                                        pointerEvents: stackIndex === 0 ? 'auto' : 'none'
                                    }}
                                    data-flip-id={val.id}
                                >
                                    {/* Video Background */}
                                    <div className="absolute inset-x-0 top-0 h-1/2 md:h-2/3 w-full bg-indigo/5 overflow-hidden">
                                        <video
                                            src={val.video}
                                            autoPlay
                                            loop
                                            muted
                                            playsInline
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
                                    </div>

                                    {/* Content Overlay */}
                                    <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end h-full z-10">
                                        <div className="flex justify-between items-center mb-auto">
                                            <div className="w-10 h-10 md:w-12 md:h-12 bg-white/90 backdrop-blur-md rounded-xl md:rounded-2xl flex items-center justify-center border border-indigo/5 shadow-sm">
                                                <span className="text-primary font-black text-base md:text-lg font-heading">{val.number}</span>
                                            </div>
                                        </div>

                                        <div className="space-y-4 md:space-y-6">
                                            <div className="space-y-2 md:space-y-4">
                                                <h3 className="text-2xl md:text-4xl font-black font-heading text-indigo uppercase leading-none tracking-tighter group-hover:text-primary transition-colors duration-500">
                                                    {val.title}
                                                </h3>
                                                <div className="h-1 md:h-1.5 w-10 md:w-12 bg-primary rounded-full group-hover:w-20 transition-all duration-500"></div>
                                            </div>
                                            <p className="text-indigo/50 text-[9px] md:text-[11px] uppercase tracking-[0.2em] md:tracking-[0.25em] font-bold leading-relaxed">
                                                {val.desc}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Decorative Scanline */}
                                    <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-10 transition-opacity bg-gradient-to-b from-transparent via-primary/20 to-transparent h-20 w-full animate-scan"></div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CoreValues;
