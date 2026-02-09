import React from 'react';

const HeroMarquee = () => {
    return (
        <div className="marquee-box w-full h-full min-h-[400px]">
            <div className="marquee-inner rounded-l-lg border-y border-l border-white/20">
                <span>Brand & Event Management Brand & Event Management</span>
            </div>
            <div className="marquee-inner rounded-r-lg border-y border-r border-white/20">
                <span>Brand & Event Management Brand & Event Management</span>
            </div>
        </div>
    );
};

export default HeroMarquee;
