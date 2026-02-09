import React from 'react';

const Consistency = () => {
    return (
        <section className="py-20 lg:py-32 px-6 md:px-16 lg:px-24 bg-white overflow-hidden">
            <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                {/* Main Featured Video */}
                <div className="relative overflow-hidden rounded-[2.5rem] md:rounded-[3rem] bg-indigo/5 border border-indigo/10 h-[400px] lg:h-[600px] card-curvy shadow-2xl order-2 lg:order-1">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover"
                    >
                        <source src="/business-characters-discussing-animation-gif-download-4651685.mp4" type="video/mp4" />
                    </video>
                    <div className="absolute bottom-8 lg:bottom-12 left-8 lg:left-12 z-20">
                        <div className="w-12 h-1 bg-primary mb-4 transform -skew-x-12"></div>
                        <p className="text-white text-[10px] md:text-xs font-bold tracking-[0.5em] uppercase drop-shadow-md">Identity & Spirit</p>
                    </div>
                </div>

                <div className="space-y-10 lg:space-y-12 order-1 lg:order-2">
                    <div className="space-y-8">
                        <div className="space-y-4">
                            <p className="text-primary font-bold tracking-[0.4em] uppercase text-[10px] md:text-xs">WHAT WE DO</p>
                            <div className="h-px w-12 bg-primary/30"></div>
                        </div>

                        <h2 className="text-4xl md:text-6xl lg:text-7xl font-black font-heading leading-tight md:leading-[1.05] tracking-tighter uppercase text-indigo">
                            <span className="masked-text">Consistency Across</span> <br />
                            <span className="masked-text">Every Dimension.</span>
                        </h2>

                        <p className="text-indigo/60 max-w-xl leading-relaxed font-light text-lg md:text-xl">
                            We provide end-to-end solutions that ensure your brand identity and event execution
                            remain flawless throughout every touchpoint.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 md:gap-6 max-w-lg">
                        {/* 360 Empirical Card */}
                        <div className="relative px-6 lg:px-8 pt-8 pb-3 rounded-[1.5rem] border border-indigo/10 bg-white overflow-hidden card-curvy h-[140px] lg:h-[160px] flex flex-col justify-end shadow-md">
                            <video
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="absolute inset-0 w-full h-full object-cover"
                            >
                                <source src="/360-degrees-animation-gif-download-9093024.mp4" type="video/mp4" />
                            </video>

                            {/* Gradient for text contrast */}
                            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-white/90 to-transparent z-0"></div>

                            <div className="relative z-10 space-y-0.5">
                                <h3 className="text-xl font-black font-heading text-primary uppercase leading-tight">360°</h3>
                                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-indigo/60">Empirical</p>
                            </div>
                        </div>

                        {/* 12 MO Support Card */}
                        <div className="relative px-8 pt-8 pb-3 rounded-[1.5rem] border border-indigo/10 bg-white overflow-hidden card-curvy h-[160px] flex flex-col justify-end shadow-md">
                            <video
                                autoPlay
                                loop
                                muted
                                playsInline
                                className="absolute inset-0 w-full h-full object-cover"
                            >
                                <source src="/day-twelve-of-the-month-animation-gif-download-4568890.mp4" type="video/mp4" />
                            </video>

                            {/* Gradient for text contrast */}
                            <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-white/90 to-transparent z-0"></div>

                            <div className="relative z-10 space-y-0.5">
                                <h3 className="text-xl font-black font-heading text-primary uppercase leading-tight">12 MO</h3>
                                <p className="text-[9px] font-black uppercase tracking-[0.2em] text-indigo/60">Support</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Consistency;
