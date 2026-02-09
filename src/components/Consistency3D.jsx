import React from 'react';

const Consistency3D = () => {
    return (
        <div className="w-full h-[500px] relative overflow-hidden flex items-center justify-center">
            {/* Abstract Geometric Composition */}
            <div className="relative w-full h-full">
                {[...Array(6)].map((_, i) => (
                    <div
                        key={i}
                        className="absolute border border-white/10 bg-white/5 backdrop-blur-sm rounded-lg animate-float-random"
                        style={{
                            width: `${Math.random() * 100 + 50}px`,
                            height: `${Math.random() * 100 + 50}px`,
                            left: `${Math.random() * 80}%`,
                            top: `${Math.random() * 80}%`,
                            animationDelay: `${Math.random() * 5}s`,
                            transform: `rotate(${Math.random() * 360}deg)`,
                            opacity: 0.3 + Math.random() * 0.5
                        }}
                    ></div>
                ))}
                {/* Central Element */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-primary/30 rounded-full animate-spin-slow">
                    <div className="absolute inset-0 border-t border-primary rounded-full"></div>
                </div>
            </div>
        </div>
    );
};

export default Consistency3D;
