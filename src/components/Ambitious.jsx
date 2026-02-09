import React from 'react';
import { Crown, Zap, Anchor, Star, Shield, TrendingUp } from 'lucide-react';

const Ambitious = () => {
    const features = [
        { icon: <Crown size={20} />, text: "Market Leaders" },
        { icon: <Zap size={20} />, text: "Game Changers" },
        { icon: <Anchor size={20} />, text: "Legacy Brands" },
        { icon: <Star size={20} />, text: "Rising Stars" },
        { icon: <Shield size={20} />, text: "Trust Builders" },
        { icon: <TrendingUp size={20} />, text: "Growth Focused" }
    ];

    return (
        <section className="py-20 lg:py-32 px-6 md:px-16 lg:px-24 bg-white overflow-hidden">
            <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                <div className="space-y-10 lg:space-y-12">
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <p className="text-primary font-bold tracking-[0.4em] uppercase text-[10px] md:text-xs">CLIENTELE</p>
                            <div className="h-px w-10 bg-primary/30"></div>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black font-heading uppercase text-indigo leading-none tracking-tighter">
                            Built for <br />the Ambitious
                        </h2>
                        <p className="text-indigo/60 max-w-md leading-relaxed text-lg lg:text-xl font-light">
                            We partner with those who dare to define the future. From established giants to disruptive startups.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
                        {features.map((item, i) => (
                            <div key={i} className="flex flex-col items-center gap-3 md:gap-4 p-4 md:p-8 bg-indigo/5 rounded-[1.25rem] md:rounded-[1.5rem] border border-indigo/10 transition-all duration-300 group card-curvy">
                                <div className="text-primary scale-75 md:scale-100">
                                    {item.icon}
                                </div>
                                <span className="text-[8px] md:text-[10px] font-black uppercase tracking-widest text-center text-indigo/60">{item.text}</span>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="relative h-[400px] lg:h-[600px] flex items-center justify-center">
                    {/* Decorative Dashed Frame */}
                    <div className="absolute top-0 right-0 w-4/5 h-4/5 border-2 border-dashed border-primary/20 rounded-[2.5rem] md:rounded-[3rem] -translate-x-4 translate-y-4"></div>

                    {/* Main Video Card */}
                    <div className="relative overflow-hidden rounded-[2.5rem] md:rounded-[3rem] w-full h-full bg-white shadow-2xl border border-indigo/10 card-curvy">
                        <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover"
                        >
                            <source src="/businessman-looks-for-business-target-animation-gif-download-13274672.mp4" type="video/mp4" />
                        </video>

                        {/* Overlay Detail */}
                        <div className="absolute top-6 md:top-10 right-6 md:right-10 z-10">
                            <div className="flex items-center gap-2 md:gap-3 bg-white/90 backdrop-blur-md px-3 md:px-4 py-1.5 md:py-2 rounded-full border border-indigo/5 shadow-sm">
                                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-primary animate-pulse rounded-full"></div>
                                <span className="text-[8px] md:text-[10px] font-black uppercase tracking-wider text-indigo">Real-time Strategy</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Ambitious;
