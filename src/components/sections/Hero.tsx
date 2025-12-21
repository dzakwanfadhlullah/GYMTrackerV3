"use client";

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Icon from '@/components/ui/Icon';
import ScrollAnimation from '@/components/ui/ScrollAnimations';

/**
 * Hero Component
 * Features a 3D parallax phone mockup and pulsing iOS download button.
 */
export default function Hero() {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const heroRef = useRef<HTMLElement>(null);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!heroRef.current) return;
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;
        const x = (clientX / innerWidth - 0.5) * 20;
        const y = (clientY / innerHeight - 0.5) * 20;
        setMousePos({ x, y });
    };

    const handleMouseLeave = () => {
        setMousePos({ x: 0, y: 0 });
    };

    const title = "Elevate Your Strength.";
    const subtitle = "Precision Tracking, Redefined.";

    return (
        <section
            id="hero"
            ref={heroRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="pt-32 pb-16 px-6 max-w-7xl mx-auto flex flex-col lg:flex-row items-center lg:items-start gap-12 lg:gap-20"
        >
            {/* Left Content */}
            <div className="w-full lg:w-[40%] flex flex-col items-center lg:items-start text-center lg:text-left pt-8">
                <div className="overflow-hidden mb-6">
                    <h1 className="font-heading text-5xl sm:text-7xl font-bold leading-[0.95] tracking-tight text-white">
                        {title.split(" ").map((word, i) => (
                            <span key={i} className="inline-block mr-3 overflow-hidden">
                                <span
                                    className="inline-block animate-in fade-in slide-in-from-bottom-full duration-700 fill-mode-both"
                                    style={{ animationDelay: `${i * 100}ms` }}
                                >
                                    {word}
                                </span>
                            </span>
                        ))}
                        <br />
                        <span className="text-primary inline-block mt-2">
                            {subtitle.split(" ").map((word, i) => (
                                <span key={i} className="inline-block mr-2 overflow-hidden">
                                    <span
                                        className="inline-block animate-in fade-in slide-in-from-bottom-full duration-700 fill-mode-both"
                                        style={{ animationDelay: `${(i + title.split(" ").length) * 100}ms` }}
                                    >
                                        {word}
                                    </span>
                                </span>
                            ))}
                        </span>
                    </h1>
                </div>

                <ScrollAnimation type="fade" delay={800}>
                    <p className="text-zinc-400 text-lg sm:text-xl leading-relaxed max-w-md mb-10">
                        LiftNode is a high-tech workout assistant designed for those serious about pushing limits. A fusion of modern aesthetics and precision data for peak performance.
                    </p>
                </ScrollAnimation>

                <ScrollAnimation type="slide-up" delay={1000}>
                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                        <button className="flex items-center justify-center gap-3 bg-primary text-black font-bold h-14 px-8 rounded-full hover:bg-primary/90 transition-all active:scale-95 animate-glow-pulse">
                            <Icon icon="mdi:apple" className="size-6" />
                            <span>Download for iOS</span>
                        </button>
                        <button className="flex items-center justify-center gap-3 bg-transparent border border-zinc-700 text-white font-semibold h-14 px-8 rounded-full hover:bg-zinc-900 transition-all active:scale-95 hover:border-zinc-500">
                            <Icon icon="mdi:android" className="size-6 text-zinc-400" />
                            <span>Android</span>
                        </button>
                    </div>
                </ScrollAnimation>

                <ScrollAnimation type="fade" delay={1200}>
                    <div className="mt-12 flex items-center gap-4 text-zinc-500 text-sm">
                        <div className="flex -space-x-3">
                            {[32, 44, 86].map((id, i) => (
                                <div key={id} className="relative size-8 rounded-full border-2 border-background overflow-hidden hover:scale-110 transition-transform cursor-pointer z-10 hover:z-20">
                                    <Image
                                        alt="User"
                                        src={`https://randomuser.me/api/portraits/${i === 1 ? 'women' : 'men'}/${id}.jpg`}
                                        fill
                                        sizes="32px"
                                        className="object-cover"
                                    />
                                </div>
                            ))}
                        </div>
                        <p>Trusted by <span className="text-white font-bold">10,000+</span> lifters</p>
                    </div>
                </ScrollAnimation>
            </div>

            {/* Right Phone Mockup */}
            <div className="w-full lg:w-[60%] relative flex justify-center lg:justify-end mt-12 lg:mt-0 perspective-1000">
                {/* Floating Badges */}
                <div className="absolute top-[10%] left-[10%] z-20 animate-float-badge delay-700 hidden sm:block">
                    <div className="bg-zinc-900/80 backdrop-blur-md border border-white/10 p-3 rounded-2xl flex items-center gap-3 shadow-2xl">
                        <div className="size-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
                            <Icon icon="solar:chart-bold" className="size-5" />
                        </div>
                        <div className="pr-2">
                            <div className="text-[10px] uppercase text-zinc-500 font-bold leading-none">Progression</div>
                            <div className="text-sm font-bold text-white">+12.5%</div>
                        </div>
                    </div>
                </div>

                <div className="absolute bottom-[20%] right-[70%] z-20 animate-float-badge hidden sm:block">
                    <div className="bg-zinc-900/80 backdrop-blur-md border border-white/10 p-3 rounded-2xl flex items-center gap-3 shadow-2xl">
                        <div className="size-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">
                            <Icon icon="solar:heart-bold" className="size-5" />
                        </div>
                        <div className="pr-2">
                            <div className="text-[10px] uppercase text-zinc-500 font-bold leading-none">Intensity</div>
                            <div className="text-sm font-bold text-white">High</div>
                        </div>
                    </div>
                </div>

                {/* Phone Container with Animated Border */}
                <div className="relative group">
                    {/* Animated Gradient Border */}
                    <div className="absolute -inset-1.5 bg-gradient-to-tr from-primary/50 via-primary/10 to-transparent rounded-[3.5rem] blur-sm opacity-50 group-hover:opacity-100 transition duration-500" />

                    <div
                        className="relative w-[320px] sm:w-[360px] h-[700px] bg-[#1a1a1a] rounded-[3rem] border-8 border-[#2a2a2a] shadow-2xl transition-transform duration-100 ease-out overflow-hidden z-10"
                        style={{
                            transform: `rotateY(${mousePos.x * -0.5}deg) rotateX(${mousePos.y * 0.5}deg) rotate(6deg)`,
                            boxShadow: `${-mousePos.x}px ${-mousePos.y + 20}px 50px -10px rgba(0,0,0,0.5)`
                        }}
                    >
                        {/* Mock Phone Status Bar */}
                        <div className="absolute inset-0 bg-background flex flex-col">
                            <div className="h-14 px-6 flex items-center justify-between pt-2">
                                <span className="font-bold text-sm text-white">9:41</span>
                                <div className="flex items-center gap-2 text-white">
                                    <Icon icon="solar:signal-bold" className="size-4" />
                                    <Icon icon="solar:wifi-bold" className="size-4" />
                                    <Icon icon="solar:battery-full-bold" className="size-4" />
                                </div>
                            </div>

                            {/* Mock App Header */}
                            <div className="px-6 py-4">
                                <div className="flex items-center justify-between mb-6">
                                    <button className="size-10 rounded-full bg-zinc-900 flex items-center justify-center text-white hover:bg-zinc-800 transition-colors">
                                        <Icon icon="solar:arrow-left-linear" className="size-6" />
                                    </button>
                                    <button className="size-10 rounded-full bg-zinc-900 flex items-center justify-center text-white hover:bg-zinc-800 transition-colors">
                                        <Icon icon="solar:user-bold" className="size-5 text-primary" />
                                    </button>
                                </div>
                                <div className="flex items-end justify-between">
                                    <div>
                                        <span className="text-zinc-500 text-sm font-medium uppercase tracking-wider">
                                            Current Session
                                        </span>
                                        <h2 className="text-3xl font-bold text-white mt-1">Push Day A</h2>
                                    </div>
                                    <div className="flex items-center gap-2 text-primary bg-primary/10 px-3 py-1.5 rounded-lg text-sm font-semibold animate-pulse">
                                        <Icon icon="solar:clock-circle-bold" className="size-4" />
                                        <span>45:20</span>
                                    </div>
                                </div>
                            </div>

                            {/* Mock App Content */}
                            <div className="flex-1 px-4 space-y-3 overflow-y-auto pb-24 no-scrollbar text-left">
                                <div className="bg-card p-4 rounded-2xl border border-border/50">
                                    <div className="flex justify-between items-center mb-4">
                                        <h3 className="font-bold text-lg text-white">Bench Press</h3>
                                        <Icon icon="solar:menu-dots-bold" className="text-zinc-500" />
                                    </div>
                                    <div className="space-y-2">
                                        <div className="grid grid-cols-10 gap-2 text-[10px] text-zinc-500 uppercase font-bold text-center mb-2">
                                            <div className="col-span-2">Set</div>
                                            <div className="col-span-3">Previous</div>
                                            <div className="col-span-2">kg</div>
                                            <div className="col-span-2">Reps</div>
                                            <div className="col-span-1" />
                                        </div>
                                        {/* Set 1 Done */}
                                        <div className="grid grid-cols-10 gap-2 items-center text-center h-10 bg-background/50 rounded-lg border border-transparent hover:bg-zinc-900/50 transition-colors">
                                            <div className="col-span-2 font-bold text-zinc-400">1</div>
                                            <div className="col-span-3 text-zinc-500 text-sm">100 × 8</div>
                                            <div className="col-span-2 font-bold text-white">100</div>
                                            <div className="col-span-2 font-bold text-white">8</div>
                                            <div className="col-span-1 flex justify-center">
                                                <div className="size-6 bg-primary rounded flex items-center justify-center">
                                                    <Icon icon="solar:check-read-bold" className="size-4 text-black" />
                                                </div>
                                            </div>
                                        </div>
                                        {/* Set 2 Active */}
                                        <div className="grid grid-cols-10 gap-2 items-center text-center h-10 bg-primary/10 rounded-lg border border-primary/30 ring-1 ring-primary/50 shadow-[0_0_15px_-3px_rgba(182,240,156,0.3)]">
                                            <div className="col-span-2 font-bold text-primary">2</div>
                                            <div className="col-span-3 text-zinc-500 text-sm">100 × 8</div>
                                            <div className="col-span-2 font-bold text-white">100</div>
                                            <div className="col-span-2 font-bold text-white border-r-2 border-primary pr-1">8</div>
                                            <div className="col-span-1 flex justify-center">
                                                <div className="size-6 bg-transparent border-2 border-zinc-700 rounded hover:border-primary cursor-pointer transition-colors" />
                                            </div>
                                        </div>
                                        {/* Set 3 Upcoming */}
                                        <div className="grid grid-cols-10 gap-2 items-center text-center h-10 opacity-50">
                                            <div className="col-span-2 font-bold text-zinc-600">3</div>
                                            <div className="col-span-3 text-zinc-600 text-sm">100 × 8</div>
                                            <div className="col-span-2 text-zinc-600">-</div>
                                            <div className="col-span-2 text-zinc-600">-</div>
                                            <div className="col-span-1 flex justify-center">
                                                <div className="size-6 border-2 border-zinc-800 rounded" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                                <div className="bg-card p-4 rounded-2xl border border-border/50 opacity-60">
                                    <div className="flex justify-between items-center mb-2">
                                        <h3 className="font-bold text-lg text-white">Incline DB Press</h3>
                                        <Icon icon="solar:menu-dots-bold" className="text-zinc-500" />
                                    </div>
                                    <p className="text-sm text-zinc-500">3 Sets • Target: 8-12 Reps</p>
                                </div>

                                {/* Finish Button Overlays */}
                                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-background via-background to-transparent pt-12">
                                    <button className="w-full h-14 bg-primary text-black font-bold text-lg rounded-2xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 hover:bg-primary/90 active:scale-95 transition-all">
                                        <span>Finish Workout</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                        {/* Notch & Glare */}
                        <div className="absolute top-3 left-1/2 -translate-x-1/2 w-28 h-8 bg-black rounded-full z-20" />
                        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none" />
                    </div>
                </div>

                {/* Background Glow */}
                <div className="absolute top-1/2 left-1/2 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full -z-10 animate-pulse-slow" />
            </div>
        </section>
    );
}
