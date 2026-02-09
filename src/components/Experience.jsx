import React from 'react';

const Experience = () => {
    const points = [
        {
            title: "BRAND EXCELLENCE",
            subtitle: "Strategic growth and identity crafting.",
            color: "from-gold/20 to-transparent"
        },
        {
            title: "SEAMLESS EXECUTION",
            subtitle: "Flawless event management and operations.",
            color: "from-dark-red/20 to-transparent"
        },
        {
            title: "DIGITAL MARKETING",
            subtitle: "Social media and digital platform mastery.",
            color: "from-white/10 to-transparent"
        }
    ];

    return (
        <section id="vision" className="py-32 bg-white/5 relative overflow-hidden">
            <div className="container mx-auto px-8">
                <div className="grid lg:grid-cols-3 gap-0">
                    {points.map((point, index) => (
                        <div
                            key={index}
                            className={`p-16 border-white/10 ${index !== 2 ? 'lg:border-r' : ''} border-b lg:border-b-0 hover:bg-gold/5 transition-all duration-700 group pointer-events-auto`}
                        >
                            <span className="text-gold font-bold text-xs tracking-widest mb-12 block">0{index + 1}</span>
                            <h4 className="text-3xl font-bold mb-6 tracking-wider font-heading group-hover:translate-x-2 transition-transform duration-500">{point.title}</h4>
                            <p className="text-white/50 leading-relaxed font-light group-hover:text-white transition-colors duration-500">{point.subtitle}</p>

                            <div className="mt-12 h-px w-0 bg-gold group-hover:w-full transition-all duration-1000"></div>
                        </div>
                    ))}
                </div>

                <div className="mt-32 text-center max-w-4xl mx-auto">
                    <h2 className="text-4xl md:text-6xl font-bold leading-tight mb-12">
                        Targeted solutions for <span className="italic font-light">premier</span> results.
                    </h2>
                    <button className="text-gold uppercase tracking-[0.3em] font-bold py-4 px-12 border border-gold/30 rounded hover:bg-gold hover:text-black transition-all duration-500">
                        Learn More
                    </button>
                </div>
            </div>
        </section>
    );
};

export default Experience;
