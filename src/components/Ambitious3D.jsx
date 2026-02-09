import React from 'react';

const Ambitious3D = () => {
    return (
        <div className="w-full h-full min-h-[400px] flex items-center justify-center relative">
            <div className="relative w-40 h-40 animate-bounce-slow">
                {/* Pyramid/Triangle abstract shape using CSS borders */}
                <div className="absolute inset-0 w-0 h-0 border-l-[80px] border-r-[80px] border-b-[140px] border-l-transparent border-r-transparent border-b-gold/20 filter blur-sm"></div>
                <div className="absolute inset-2 w-0 h-0 border-l-[72px] border-r-[72px] border-b-[126px] border-l-transparent border-r-transparent border-b-gold/80 drop-shadow-[0_0_20px_rgba(226,174,0,0.5)]"></div>

                {/* Glow effect */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-gold/5 blur-xl rounded-full animate-pulse-slow"></div>
            </div>
        </div>
    );
};

export default Ambitious3D;
