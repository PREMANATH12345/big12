import { useEffect, useRef } from "react";
import gsap from "gsap";

export const TextGenerateEffect = ({ words, className }) => {
    const containerRef = useRef(null);
    const wordsArray = words.split(" ");

    useEffect(() => {
        if (!containerRef.current) return;

        const spans = containerRef.current.querySelectorAll('.word-span');

        // Set initial state
        gsap.set(spans, {
            opacity: 0,
            y: 20,
            filter: 'blur(10px)'
        });

        // Animate each word sequentially
        gsap.to(spans, {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.8,
            stagger: 0.3,
            ease: "power3.out",
            delay: 0.2
        });
    }, []);

    return (
        <div ref={containerRef} className={className}>
            {wordsArray.map((word, idx) => (
                <span
                    key={word + idx}
                    className="word-span inline-block"
                >
                    {word}{" "}
                </span>
            ))}
        </div>
    );
};
