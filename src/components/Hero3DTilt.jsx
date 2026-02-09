import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

const Hero3DTilt = ({ children }) => {
    const containerRef = useRef(null);
    const contentRef = useRef(null);

    useEffect(() => {
        const container = containerRef.current;
        const content = contentRef.current;

        if (!container || !content) return;

        // Set initial perspective
        gsap.set(container, { perspective: 1000 });

        // Setup quickTo for performant animation
        const xTo = gsap.quickTo(content, "rotationY", { duration: 0.5, ease: "power3" });
        const yTo = gsap.quickTo(content, "rotationX", { duration: 0.5, ease: "power3" });

        // Parallax for inner content (if needed, or applies to the whole block)
        const xPosTo = gsap.quickTo(content, "x", { duration: 0.5, ease: "power3" });
        const yPosTo = gsap.quickTo(content, "y", { duration: 0.5, ease: "power3" });

        const handleMouseMove = (e) => {
            const rect = container.getBoundingClientRect();
            const width = rect.width;
            const height = rect.height;

            // Calculate relative position within the container
            // Mouse relative to the center of the element
            const mouseX = e.clientX - rect.left - width / 2;
            const mouseY = e.clientY - rect.top - height / 2;

            // Rotation values (max tilt 15 degrees)
            const rotateY = gsap.utils.interpolate(-15, 15, mouseX / (width / 2));
            const rotateX = gsap.utils.interpolate(15, -15, mouseY / (height / 2)); // Inverted for natural tilt

            // Update animations
            xTo(rotateY);
            yTo(rotateX);

            // Subtle movement
            xPosTo(mouseX * 0.05);
            yPosTo(mouseY * 0.05);
        };

        const handleMouseLeave = () => {
            xTo(0);
            yTo(0);
            xPosTo(0);
            yPosTo(0);
        };

        container.addEventListener('mousemove', handleMouseMove);
        container.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            container.removeEventListener('mousemove', handleMouseMove);
            container.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, []);

    return (
        <div ref={containerRef} className="w-full h-full flex items-center justify-center p-10 cursor-pointer perspective-1000">
            <div
                ref={contentRef}
                className="relative w-full h-full flex items-center justify-center transform-style-3d will-change-transform"
            >
                {children}
            </div>
        </div>
    );
};

export default Hero3DTilt;
