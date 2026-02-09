import React from 'react';

const Vision = () => {
    return (
        <section id="vision" className="py-40 relative bg-zinc-950">
            <div className="container mx-auto px-8 flex flex-col lg:flex-row gap-20 items-center">
                <div className="lg:w-1/2 space-y-8">
                    <h2 className="text-sm font-bold text-gold uppercase tracking-[0.5em] mb-4">OUR VISION</h2>
                    <h3 className="text-5xl md:text-8xl font-black font-heading leading-[0.9]">
                        REDEFINING <span className="text-gold">EXPERIENCES</span>
                    </h3>
                    <p className="text-white/50 text-xl leading-relaxed font-light">
                        We believe that every brand has a story that deserves to be told with power and precision.
                        Our mission is to bridge the gap between imagination and execution, creating moments
                        that don't just happen—they resonate.
                    </p>
                    <div className="flex gap-12 pt-8">
                        <div>
                            <p className="text-4xl font-bold text-gold font-heading">100+</p>
                            <p className="text-white/40 text-xs uppercase tracking-widest mt-2">Events Managed</p>
                        </div>
                        <div>
                            <p className="text-4xl font-bold text-gold font-heading">50+</p>
                            <p className="text-white/40 text-xs uppercase tracking-widest mt-2">Brands Partnered</p>
                        </div>
                    </div>
                </div>

                <div className="lg:w-1/2 relative aspect-square w-full max-w-lg">
                    <div className="absolute inset-0 border border-gold/20 rotate-3"></div>
                    <div className="absolute inset-0 border border-gold rotate-6 translate-x-4 -translate-y-4"></div>
                    <div className="absolute inset-0 bg-gold/10 flex items-center justify-center">
                        <span className="text-gold text-9xl font-black opacity-10">RXV</span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Vision;
