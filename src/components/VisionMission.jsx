import React from 'react';

const VisionMission = () => {
    return (
        <section className="py-20 lg:py-24 px-6 md:px-16 lg:px-24">
            <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Vision Card */}
                <div className="group relative p-8 lg:p-12 rounded-3xl bg-white border border-indigo/10 shadow-lg overflow-hidden hover:border-primary/50 transition-all duration-500 card-curvy">
                    <div className="absolute top-0 right-0 p-6 lg:p-8 opacity-10 font-heading text-4xl lg:text-6xl text-indigo font-black">01</div>
                    <div className="relative z-10 space-y-4 lg:space-y-6">
                        <h3 className="text-primary text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase">Vision</h3>
                        <p className="text-xl lg:text-2xl font-medium leading-relaxed text-indigo">
                            To build brands and experiences that remain relevant, powerful, and impactful across all 12 months of the year.
                        </p>
                        <div className="w-12 h-1 bg-primary group-hover:w-24 transition-all duration-500"></div>
                    </div>
                </div>

                {/* Mission Card */}
                <div className="group relative p-8 lg:p-12 rounded-3xl bg-white border border-indigo/10 shadow-lg overflow-hidden hover:border-primary/50 transition-all duration-500 card-curvy">
                    <div className="absolute top-0 right-0 p-6 lg:p-8 opacity-10 font-heading text-4xl lg:text-6xl text-indigo font-black">02</div>
                    <div className="relative z-10 space-y-4 lg:space-y-6">
                        <h3 className="text-primary text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase">Mission</h3>
                        <p className="text-xl lg:text-2xl font-medium leading-relaxed text-indigo">
                            To deliver strategy-led branding and event solutions by combining creativity, execution, and insight, enabling brands to grow, engage, and stand out.
                        </p>
                        <div className="w-12 h-1 bg-primary group-hover:w-24 transition-all duration-500"></div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default VisionMission;
