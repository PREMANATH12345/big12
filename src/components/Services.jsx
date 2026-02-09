import React from 'react';

const Services = () => {
    const targetAudiences = [
        {
            title: "Corporates & Enterprises",
            desc: "Comprehensive brand solutions and corporate event management tailored for industry leaders.",
            icon: "🏢"
        },
        {
            title: "Entertainment & Brands",
            desc: "Creating cinematic live experiences and high-impact brand activations that resonate.",
            icon: "🎭"
        },
        {
            title: "Startups",
            desc: "Strategic brand positioning and launch events for emerging companies making their mark.",
            icon: "🚀"
        },
        {
            title: "Artists & NGOs",
            desc: "Dedicated support for cultural initiatives, artist management, and social impact programs.",
            icon: "🎨"
        }
    ];

    const expertises = [
        {
            title: "Brand Excellence",
            items: ["Brand Positioning", "Strategic Growth", "Visual Identity", "Market Research"]
        },
        {
            title: "Event Execution",
            items: ["Seamless Operations", "VIP Management", "Technical Production", "Rsvp & Guest Lists"]
        },
        {
            title: "Digital Mastery",
            items: ["Social Media Strategy", "Content Creation", "Digital Advertising", "Analytics"]
        }
    ];

    return (
        <section id="expertise" className="py-32 relative bg-black overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-gold/5 blur-[100px] pointer-events-none"></div>

            <div className="container mx-auto px-8">
                <div className="mb-24">
                    <h2 className="text-sm font-bold text-gold uppercase tracking-[0.5em] mb-4">OUR EXPERTISE</h2>
                    <h3 className="text-5xl md:text-7xl font-bold font-heading">Targeted <span className="text-gold italic">Impact.</span></h3>
                </div>

                <div className="grid lg:grid-cols-3 gap-12 mb-32">
                    {expertises.map((exp, i) => (
                        <div key={i} className="space-y-8 group">
                            <div className="flex items-center gap-4">
                                <span className="text-gold text-2xl font-bold font-heading">0{i + 1}</span>
                                <h4 className="text-2xl font-bold tracking-tight">{exp.title}</h4>
                            </div>
                            <ul className="space-y-4">
                                {exp.items.map((item, j) => (
                                    <li key={j} className="text-white/40 group-hover:text-white/80 transition-colors duration-300 flex items-center gap-2">
                                        <span className="w-1 h-1 bg-gold rounded-full"></span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>

                <div className="mb-16">
                    <h2 className="text-sm font-bold text-gold uppercase tracking-[0.5em] mb-4">TARGET AUDIENCE</h2>
                    <h3 className="text-4xl md:text-6xl font-bold font-heading mb-12">Who we <span className="text-gold">Empower.</span></h3>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                        {targetAudiences.map((audience, index) => (
                            <div
                                key={index}
                                className="glass-card p-8 border-transparent hover:border-gold/30 hover:bg-white/5 transition-all duration-500"
                            >
                                <div className="text-3xl mb-6">{audience.icon}</div>
                                <h4 className="text-lg font-bold mb-3">{audience.title}</h4>
                                <p className="text-white/40 text-sm leading-relaxed">
                                    {audience.desc}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services;
