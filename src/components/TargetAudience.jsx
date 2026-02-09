import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { Draggable } from 'gsap/all';
import { ChevronLeft, ChevronRight } from 'lucide-react';

gsap.registerPlugin(Draggable);

const TargetAudience = () => {
    const containerRef = useRef(null);
    const cardsRef = useRef([]);
    const dragProxyRef = useRef(null);
    const scrubTween = useRef(null);
    const seamlessLoop = useRef(null);
    // Use a ref to store the current offset so we can update it in onUpdate and use it in scrollToOffset
    const playhead = useRef({ offset: 0 });

    const audiences = [
        {
            id: 1,
            title: "Corporates & Enterprises",
            desc: "Strategic growth",
            color: "bg-indigo/5",
            video: "/data-analytics-animation-gif-download-13528260.mp4"
        },
        {
            id: 2,
            title: "Lifestyle Brands",
            desc: "High engagement",
            color: "bg-primary/5",
            video: "/handbag-animation-gif-download-9984400.mp4"
        },
        {
            id: 3,
            title: "Startups",
            desc: "Market entry",
            color: "bg-indigo/5",
            video: "/launch-animation-gif-download-12093061.mp4"
        },
        {
            id: 4,
            title: "Event Platforms",
            desc: "Live experiences",
            color: "bg-primary/5",
            video: "/seminar-knowledge-sharing-animation-gif-download-11825148.mp4"
        },
        {
            id: 5,
            title: "Brand Management",
            desc: "Execution excellence",
            color: "bg-indigo/5",
            video: "/business-people-working-on-brand-management-animation-gif-download-13785654.mp4"
        },
        // Duplicate for seamless loop
        {
            id: 1,
            title: "Corporates & Enterprises",
            desc: "Strategic growth",
            color: "bg-indigo/5",
            video: "/data-analytics-animation-gif-download-13528260.mp4"
        },
        {
            id: 2,
            title: "Lifestyle Brands",
            desc: "High engagement",
            color: "bg-primary/5",
            video: "/handbag-animation-gif-download-9984400.mp4"
        },
        {
            id: 3,
            title: "Startups",
            desc: "Market entry",
            color: "bg-indigo/5",
            video: "/launch-animation-gif-download-12093061.mp4"
        },
        {
            id: 4,
            title: "Event Platforms",
            desc: "Live experiences",
            color: "bg-primary/5",
            video: "/seminar-knowledge-sharing-animation-gif-download-11825148.mp4"
        },
        {
            id: 5,
            title: "Brand Management",
            desc: "Execution excellence",
            color: "bg-indigo/5",
            video: "/business-people-working-on-brand-management-animation-gif-download-13785654.mp4"
        }
    ];

    useEffect(() => {
        const cardsArr = cardsRef.current.filter(el => el !== null);
        const spacing = 0.15;
        const snap = gsap.utils.snap(spacing);

        // Set initial state
        gsap.set(cardsArr, { xPercent: 400, opacity: 0, scale: 0 });

        const animateFunc = element => {
            const tl = gsap.timeline();
            tl.fromTo(element,
                { scale: 0, opacity: 0 },
                { scale: 1, opacity: 1, zIndex: 100, duration: 0.5, yoyo: true, repeat: 1, ease: "power1.in", immediateRender: false }
            )
                .fromTo(element, { xPercent: 400 }, { xPercent: -400, duration: 1, ease: "none", immediateRender: false }, 0);
            return tl;
        };

        const buildSeamlessLoop = (items, spacing, animateFunc) => {
            let overlap = Math.ceil(1 / spacing),
                startTime = items.length * spacing + 0.5,
                loopTime = (items.length + overlap) * spacing + 1,
                rawSequence = gsap.timeline({ paused: true }),
                loop = gsap.timeline({
                    paused: true,
                    repeat: -1,
                    onRepeat() {
                        this._time === this._dur && (this._tTime += this._dur - 0.01);
                    }
                }),
                l = items.length + overlap * 2,
                time, i, index;

            for (i = 0; i < l; i++) {
                index = i % items.length;
                time = i * spacing;
                rawSequence.add(animateFunc(items[index]), time);
                i <= items.length && loop.add("label" + i, time);
            }

            rawSequence.time(startTime);
            loop.to(rawSequence, {
                time: loopTime,
                duration: loopTime - startTime,
                ease: "none"
            }).fromTo(rawSequence, { time: overlap * spacing + 1 }, {
                time: startTime,
                duration: startTime - (overlap * spacing + 1),
                immediateRender: false,
                ease: "none"
            });
            return loop;
        };

        const loop = buildSeamlessLoop(cardsArr, spacing, animateFunc);
        seamlessLoop.current = loop;

        const wrapTime = gsap.utils.wrap(0, loop.duration());

        const scrub = gsap.to(playhead.current, {
            offset: 0,
            onUpdate() {
                loop.time(wrapTime(playhead.current.offset));
            },
            duration: 0.8,
            ease: "power3.out",
            paused: true
        });
        scrubTween.current = scrub;

        const scrollToOffset = (offset) => {
            let snappedTime = snap(offset);
            scrub.vars.offset = snappedTime;
            scrub.invalidate().restart();
        };

        window.scrollToCarousel = scrollToOffset;
        window.getCarouselOffset = () => playhead.current.offset;
        window.getCarouselSpacing = () => spacing;

        Draggable.create(dragProxyRef.current, {
            type: "x",
            trigger: containerRef.current.parentElement,
            onPress() {
                this.startOffset = playhead.current.offset;
            },
            onDrag() {
                playhead.current.offset = this.startOffset + (this.startX - this.x) * 0.001;
                loop.time(wrapTime(playhead.current.offset));
            },
            onDragEnd() {
                scrollToOffset(playhead.current.offset);
            }
        });

        return () => {
            delete window.scrollToCarousel;
            delete window.getCarouselOffset;
            delete window.getCarouselSpacing;
        };
    }, []);

    const handleNext = () => {
        if (window.scrollToCarousel) {
            window.scrollToCarousel(window.getCarouselOffset() + window.getCarouselSpacing());
        }
    };

    const handlePrev = () => {
        if (window.scrollToCarousel) {
            window.scrollToCarousel(window.getCarouselOffset() - window.getCarouselSpacing());
        }
    };

    return (
        <section className="py-24 w-full bg-white relative flex flex-col items-center justify-center overflow-hidden min-h-[90vh]">
            <div className="absolute top-12 left-0 w-full text-center z-10 pointer-events-none px-6">
                <p className="text-primary font-bold tracking-[0.4em] uppercase text-[10px] mb-4">REACH</p>
                <h2 className="text-4xl md:text-6xl font-black font-heading uppercase text-indigo tracking-tighter">
                    Target Audience
                </h2>
                <div className="h-1 w-24 bg-primary mx-auto rounded-full mt-4"></div>
            </div>

            <div className="relative w-full flex-1 flex items-center justify-center py-20 px-4">
                <ul ref={containerRef} className="relative w-full max-w-[18rem] md:max-w-[22rem] h-[26rem] md:h-[30rem]">
                    {audiences.map((aud, i) => (
                        <li
                            key={i}
                            ref={el => cardsRef.current[i] = el}
                            className={`absolute inset-0 list-none rounded-[2rem] md:rounded-[2.5rem] ${aud.color} border border-indigo/10 flex flex-col group shadow-2xl bg-white select-none overflow-hidden`}
                            style={{
                                width: '100%',
                                height: '100%'
                            }}
                        >
                            {/* Video Container */}
                            <div className="h-1/2 w-full relative overflow-hidden bg-indigo/5">
                                <video
                                    src={aud.video}
                                    autoPlay
                                    loop
                                    muted
                                    playsInline
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>

                                <div className="absolute top-4 left-4 md:top-6 md:left-6 z-10">
                                    <div className="w-8 h-8 md:w-10 md:h-10 bg-white/90 backdrop-blur-md rounded-lg md:rounded-xl flex items-center justify-center border border-indigo/5 shadow-sm">
                                        <span className="text-primary font-black text-xs md:text-sm font-heading italic">0{aud.id}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Text Content */}
                            <div className="flex-1 p-6 md:p-10 flex flex-col justify-end space-y-4 md:space-y-6">
                                <div className="space-y-2 md:space-y-4">
                                    <h4 className="font-black text-xl md:text-3xl leading-tight text-indigo uppercase font-heading group-hover:text-primary transition-colors duration-500 line-clamp-2">
                                        {aud.title}
                                    </h4>
                                    <div className="h-1 w-10 md:h-1.5 md:w-12 bg-primary rounded-full group-hover:w-20 transition-all duration-500"></div>
                                </div>
                                <p className="text-indigo/50 text-[8px] md:text-[10px] uppercase tracking-[0.2em] md:tracking-[0.25em] font-bold leading-relaxed">
                                    {aud.desc}
                                </p>
                            </div>

                            <div className="absolute bottom-6 right-6 md:bottom-10 md:right-10 opacity-0 group-hover:opacity-20 transition-opacity pointer-events-none">
                                <div className="w-1.5 h-1.5 md:w-2 md:h-2 bg-primary rounded-full animate-ping"></div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="flex gap-4 md:gap-8 mt-8 md:mt-12 mb-12">
                <button
                    onClick={handlePrev}
                    className="group flex items-center justify-center w-14 h-14 md:w-20 md:h-20 rounded-full border-2 border-indigo/10 hover:border-primary hover:bg-primary hover:text-white transition-all duration-500 shadow-xl active:scale-90"
                >
                    <ChevronLeft size={24} className="md:size-[32px] group-hover:-translate-x-1 transition-transform" />
                </button>
                <button
                    onClick={handleNext}
                    className="group flex items-center justify-center w-14 h-14 md:w-20 md:h-20 rounded-full border-2 border-indigo/10 hover:border-primary hover:bg-primary hover:text-white transition-all duration-500 shadow-xl active:scale-90"
                >
                    <ChevronRight size={24} className="md:size-[32px] group-hover:translate-x-1 transition-transform" />
                </button>
            </div>

            <div ref={dragProxyRef} className="drag-proxy fixed opacity-0 pointer-events-none"></div>
        </section>
    );
};

export default TargetAudience;
