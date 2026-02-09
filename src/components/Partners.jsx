import React from 'react';

const Partners = () => {
    const partners = [
        "LUXURY BRAND A", "EVENT CORP B", "STARTUP HUB C", "ARTIST COLLECTIVE D", "NGO GLOBAL E"
    ];

    return (
        <section id="partners" className="py-24 bg-zinc-900 border-y border-white/5 overflow-hidden">
            <div className="container mx-auto px-8">
                <h2 className="text-center text-white/20 uppercase tracking-[0.5em] text-xs font-bold mb-16">Trusted by Industry Leaders</h2>

                <div className="flex flex-wrap justify-center gap-12 md:gap-24 opacity-30 grayscale hover:grayscale-0 transition-all duration-700">
                    {partners.map((partner, i) => (
                        <div key={i} className="text-2xl md:text-3xl font-black font-heading tracking-tighter whitespace-nowrap">
                            {partner}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Partners;
