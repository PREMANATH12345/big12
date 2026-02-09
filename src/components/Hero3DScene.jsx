import React from 'react';

const Hero3DScene = () => {
    return (
        <div className="w-full h-[600px] relative flex items-center justify-center perspective-[1000px]">
            {/* CSS 3D Animated Sphere equivalent */}
            <div className="relative w-96 h-96 animate-float-slow transform-style-3d">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#8B1111] to-black opacity-90 blur-xl animate-pulse-slow"></div>
                <div className="absolute inset-0 rounded-full border border-primary/30 rotate-45 animate-spin-slow"></div>
                <div className="absolute inset-4 rounded-full border border-white/10 -rotate-45 animate-reverse-spin"></div>

                {/* Floating Orb Center */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48 rounded-full bg-gradient-radial from-primary via-[#500] to-black shadow-[0_0_100px_rgba(139,17,17,0.5)]"></div>

                {/* Orbiting Elements */}
                <div className="absolute top-0 left-1/2 w-4 h-4 bg-gold rounded-full shadow-[0_0_20px_#E2AE00] animate-orbit-1"></div>
                <div className="absolute bottom-10 right-10 w-3 h-3 bg-gold rounded-full shadow-[0_0_20px_#E2AE00] animate-orbit-2"></div>
            </div>
        </div>
    );
};

export default Hero3DScene;
