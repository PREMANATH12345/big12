import React, { useEffect, useRef } from 'react';

const MouseFluid = () => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];
        let mouse = { x: 0, y: 0 };
        let lastMouse = { x: 0, y: 0 };

        const handleResize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };

        const handleMouseMove = (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;

            // Add particles on move based on distance
            const dist = Math.hypot(mouse.x - lastMouse.x, mouse.y - lastMouse.y);
            if (dist > 2) {
                addParticle(mouse.x, mouse.y);
                lastMouse.x = mouse.x;
                lastMouse.y = mouse.y;
            }
        };

        const addParticle = (x, y) => {
            particles.push({
                x,
                y,
                size: Math.random() * 30 + 50, // Large glowing spots
                life: 1, // 1 to 0
                decay: 0.02,
                color: Math.random() > 0.5 ? '8, 16, 109' : '139, 17, 17' // Indigo or Primary Red
            });
        };

        const animate = () => {
            ctx.clearRect(0, 0, width, height);

            // Use "screen" or "lighter" blend mode for glowing effect
            ctx.globalCompositeOperation = 'screen';

            particles.forEach((p, i) => {
                p.life -= p.decay;
                p.size *= 0.95; // Shrink slightly

                if (p.life <= 0) {
                    particles.splice(i, 1);
                } else {
                    ctx.beginPath();
                    const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.size);
                    gradient.addColorStop(0, `rgba(${p.color}, ${p.life * 0.4})`);
                    gradient.addColorStop(1, `rgba(${p.color}, 0)`);

                    ctx.fillStyle = gradient;
                    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                    ctx.fill();
                }
            });

            requestAnimationFrame(animate);
        };

        window.addEventListener('resize', handleResize);
        window.addEventListener('mousemove', handleMouseMove);

        handleResize();
        animate();

        return () => {
            window.removeEventListener('resize', handleResize);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none z-0 mix-blend-screen opacity-80"
            style={{ filter: 'blur(40px)' }} // Heavy blur for fluid effect
        />
    );
};

export default MouseFluid;
