import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import HeroMarquee from './HeroMarquee';
import { TextGenerateEffect } from './ui/text-generate-effect';
import Hero3DTilt from './Hero3DTilt';

const Hero = () => {
    const containerRef = useRef();

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animate all hero-content children except the heading
            gsap.from(".hero-content > *:not(.text-generate)", {
                y: 100,
                opacity: 0,
                duration: 1.2,
                stagger: 0.2,
                ease: "power4.out"
            });

            gsap.from(".hero-3d", {
                scale: 0.8,
                opacity: 0,
                duration: 2,
                ease: "power2.out",
                delay: 0.5
            });
        }, containerRef);
        return () => ctx.revert();
    }, []);

    return (
        <section ref={containerRef} className="relative min-h-[90vh] lg:min-h-screen flex items-center pt-32 lg:pt-24 overflow-hidden px-6 md:px-16 lg:px-24">
            <div className="container mx-auto grid lg:grid-cols-2 gap-12 items-center">
                <div className="hero-content space-y-8 lg:space-y-10 z-10 text-center lg:text-left">
                    <div className="space-y-2 inline-block lg:block">
                        <p className="text-primary font-bold tracking-[0.4em] uppercase text-[10px] md:text-xs">Brand & Event Management</p>
                        <div className="h-px w-12 bg-primary mx-auto lg:mx-0"></div>
                    </div>

                    <TextGenerateEffect
                        words="CONCEPT CREATE CONQUER"
                        className="text-generate text-5xl md:text-7xl lg:text-9xl font-black leading-[1.1] tracking-tighter uppercase font-heading text-indigo"
                    />

                    <div className="space-y-4 flex flex-col items-center lg:items-start">
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                            <p className="text-[10px] md:text-xs font-bold tracking-widest uppercase text-indigo/70">Empirical | Data Driven</p>
                        </div>
                        <div className="flex items-center gap-3">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                            <p className="text-[10px] md:text-xs font-bold tracking-widest uppercase text-indigo/70">Multi-Dimensional</p>
                        </div>
                    </div>
                </div>

                <div className="hero-3d relative hidden lg:flex h-full min-h-[400px] lg:min-h-[600px] lg:-mr-20 items-center justify-center">
                    <div className="absolute inset-0 bg-primary/10 blur-[150px] rounded-full lg:translate-x-20 z-0"></div>
                    <div className="relative z-10 w-full flex items-center justify-center scale-75 lg:scale-90">
                        <Hero3DTilt>
                            <HeroMarquee />
                        </Hero3DTilt>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
