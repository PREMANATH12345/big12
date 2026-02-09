import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const HorizontalScrollText = () => {
    const sectionRef = useRef(null);
    const textRef = useRef(null);
    const charsRef = useRef([]);

    const textContent = "LET'S CREATE MAGIC";
    const chars = textContent.split('');

    useEffect(() => {
        const section = sectionRef.current;
        const text = textRef.current;
        const charElements = charsRef.current.filter(el => el !== null);

        if (!section || !text || charElements.length === 0) return;

        // Ensure clean state
        gsap.set(text, { x: 0, xPercent: 0 });
        gsap.set(charElements, { clearProps: "all" });

        // 1. Horizontal Scroll Tween
        const scrollTween = gsap.to(text, {
            xPercent: -100,
            ease: "none",
            scrollTrigger: {
                trigger: section,
                pin: true,
                start: "top top",
                end: "+=5000",
                scrub: true,
                invalidateOnRefresh: true,
                anticipatePin: 1
            }
        });

        // 2. Individual Character Animations using containerAnimation
        charElements.forEach((char) => {
            gsap.from(char, {
                yPercent: gsap.utils.random(-200, 200),
                rotation: gsap.utils.random(-20, 20),
                opacity: 0,
                scale: 0.5,
                ease: "back.out(1.2)",
                scrollTrigger: {
                    trigger: char,
                    containerAnimation: scrollTween,
                    start: "left 100%",
                    end: "left 30%",
                    scrub: 1
                }
            });
        });

        // Forced refresh just in case
        ScrollTrigger.refresh();

        return () => {
            if (scrollTween.scrollTrigger) scrollTween.scrollTrigger.kill();
            ScrollTrigger.getAll().forEach(t => {
                if (t.vars.containerAnimation === scrollTween) t.kill();
            });
        };
    }, []);

    return (
        <section
            ref={sectionRef}
            className="Horizontal h-screen w-full relative flex items-center bg-white overflow-hidden"
            style={{
                height: '100vh',
                overflow: 'hidden'
            }}
        >
            {/* Background Text Label */}
            <div className="absolute top-20 left-0 w-full text-center z-10 pointer-events-none">
                <p className="text-indigo/20 text-xs font-bold tracking-[0.5em] uppercase">READY TO START?</p>
            </div>

            {/* Horizontal Text Block */}
            <div className="w-full h-full flex items-center overflow-hidden">
                <h2
                    ref={textRef}
                    className="Horizontal__text flex whitespace-nowrap font-heading font-black uppercase text-indigo select-none"
                    style={{
                        display: 'flex',
                        width: 'max-content',
                        whiteSpace: 'nowrap',
                        gap: '2vw',
                        paddingLeft: '100vw',
                        fontSize: 'clamp(3rem, 12vw, 15rem)',
                        lineHeight: '1.1'
                    }}
                >
                    {chars.map((char, index) => (
                        <span
                            key={index}
                            ref={el => charsRef.current[index] = el}
                            className="inline-block"
                            style={{ display: 'inline-block' }}
                        >
                            {char === ' ' ? '\u00A0' : char}
                        </span>
                    ))}
                </h2>
            </div>

            {/* Fixed CTA Button */}
            <div className="absolute bottom-20 left-0 w-full flex justify-center z-10">
                <button className="px-12 py-5 bg-indigo text-white rounded-full font-black uppercase tracking-[0.2em] text-xs hover:bg-primary transition-all duration-500 hover:scale-105 active:scale-95 shadow-2xl">
                    WORK WITH US
                </button>
            </div>
        </section>
    );
};

export default HorizontalScrollText;
