import React, { useRef, useLayoutEffect } from 'react';
import gsap from 'gsap';

const Loader = ({ onLoadingComplete }) => {
    const containerRef = useRef(null);
    const logoRef = useRef(null);
    const ringRef = useRef(null);

    useLayoutEffect(() => {
        const ctx = gsap.context(() => {
            const tl = gsap.timeline({
                onComplete: () => {
                    if (onLoadingComplete) onLoadingComplete();
                }
            });

            // Initial State
            gsap.set(logoRef.current, { scale: 0.8, opacity: 0 });
            gsap.set(ringRef.current, { rotation: 0 });

            // Animation
            tl.to(logoRef.current, { scale: 1, opacity: 1, duration: 0.5, ease: "power2.out" })
                .to(ringRef.current, { rotation: 360, duration: 0.8, repeat: 1, ease: "linear" }, "<")
                .to(containerRef.current, { opacity: 0, duration: 0.5, ease: "power2.inOut" }, ">0.2");

        }, containerRef);

        return () => ctx.revert();
    }, [onLoadingComplete]);

    return (
        <div ref={containerRef} className="fixed inset-0 z-[100] flex items-center justify-center bg-white">
            <div className="relative flex items-center justify-center w-64 h-64">
                {/* Logo */}
                <img
                    ref={logoRef}
                    src="/Logovariation1.PNG"
                    alt="Loading..."
                    className="w-32 h-auto object-contain relative z-10"
                />

                {/* Spinning Ring Segment */}
                <div ref={ringRef} className="absolute inset-0 w-full h-full rounded-full border-4 border-transparent border-t-[#6f0013] border-r-[#6f0013]"></div>

                {/* Faint Full Ring Background */}
                <div className="absolute inset-0 w-full h-full border-4 border-[#6f0013]/20 rounded-full"></div>
            </div>
        </div>
    );
};

export default Loader;
