import React from 'react';

const Background3D = () => {
    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {/* Background Particles CSS Only */}
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--color-bg-dark)_0%,_#000_100%)]"></div>
            {[...Array(20)].map((_, i) => (
                <div
                    key={i}
                    className="absolute rounded-full bg-primary/10 blur-xl animate-float-slow"
                    style={{
                        width: `${Math.random() * 400 + 100}px`,
                        height: `${Math.random() * 400 + 100}px`,
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                        animationDuration: `${Math.random() * 10 + 10}s`,
                        animationDelay: `${Math.random() * 5}s`
                    }}
                ></div>
            ))}
        </div>
    );
};

export default Background3D;
