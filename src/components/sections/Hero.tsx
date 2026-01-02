"use client";

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import Icon from '@/components/ui/Icon';
import ScrollAnimation from '@/components/ui/ScrollAnimations';

/**
 * Hero Component: The Ultimate SaaS Hero
 * Features magnetic CTAs, 3D spatial phone sequence, and reactive telemetry particles.
 */
export default function Hero() {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const [magneticPos, setMagneticPos] = useState({ x: 0, y: 0 });
    const heroRef = useRef<HTMLElement>(null);
    const magneticBtnRef = useRef<HTMLAnchorElement>(null);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!heroRef.current) return;
        const { clientX, clientY } = e;
        const { innerWidth, innerHeight } = window;

        // 3D Tilt Logic
        const x = (clientX / innerWidth - 0.5) * 20;
        const y = (clientY / innerHeight - 0.5) * 20;
        setMousePos({ x, y });

        // Magnetic Button Logic
        if (magneticBtnRef.current) {
            const btn = magneticBtnRef.current.getBoundingClientRect();
            const btnCenterX = btn.left + btn.width / 2;
            const btnCenterY = btn.top + btn.height / 2;

            const distanceX = clientX - btnCenterX;
            const distanceY = clientY - btnCenterY;
            const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);

            if (distance < 100) {
                setMagneticPos({ x: distanceX * 0.3, y: distanceY * 0.3 });
            } else {
                setMagneticPos({ x: 0, y: 0 });
            }
        }
    };

    const handleMouseLeave = () => {
        setMousePos({ x: 0, y: 0 });
        setMagneticPos({ x: 0, y: 0 });
    };

    const title = "Your Personal Gym Companion.";
    const subtitle = "Track Smarter, Lift Stronger.";

    return (
        <section
            id="hero"
            ref={heroRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="pt-24 pb-8 px-6 max-w-7xl mx-auto flex flex-col lg:flex-row items-center lg:items-start gap-8 lg:gap-12 relative overflow-visible min-h-[calc(100vh-80px)]"
        >
            {/* Background Spatial Particles (Interactive) */}
            <div
                className="absolute inset-0 pointer-events-none opacity-20 hidden lg:block"
                style={{
                    transform: `translateX(${mousePos.x * 0.5}px) translateY(${mousePos.y * 0.5}px)`
                }}
            >
                <div className="absolute top-1/4 left-1/4 size-1 bg-primary rounded-full blur-[1px]" />
                <div className="absolute top-1/2 right-1/4 size-1 bg-primary rounded-full blur-[1px]" />
                <div className="absolute bottom-1/4 left-1/3 size-1 bg-primary rounded-full blur-[1px]" />
            </div>

            {/* Left Content */}
            <div className="w-full lg:w-[40%] flex flex-col items-center lg:items-start text-center lg:text-left pt-4 z-10">
                <div className="overflow-hidden mb-4">
                    <h1 className="font-heading text-5xl sm:text-7xl font-bold leading-[1.1] tracking-tight text-white">
                        {title.split(" ").map((word, i) => (
                            <span key={i} className="inline-block mr-3 overflow-hidden pb-2">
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
                                <span key={i} className="inline-block mr-2 overflow-hidden pb-2">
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
                    <p className="text-zinc-400 text-base sm:text-lg leading-relaxed max-w-md mb-6">
                        A modern, privacy-first mobile app to track your workouts with precision. 100+ exercises, real-time analytics, and comprehensive history—all stored locally on your device.
                    </p>
                </ScrollAnimation>

                <ScrollAnimation type="slide-up" delay={1000}>
                    <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                        <a
                            href="/liftnode-beta-v1.apk"
                            download
                            ref={magneticBtnRef}
                            style={{ transform: `translate(${magneticPos.x}px, ${magneticPos.y}px)` }}
                            className="flex items-center justify-center gap-3 bg-primary text-black font-black text-xs uppercase tracking-[0.2em] h-14 px-10 rounded-xl hover:bg-white transition-all duration-200 active:scale-95 shadow-[0_0_20px_rgba(182,240,156,0.3)] group relative overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                            <div className="relative flex items-center gap-2 group-hover:text-black">
                                <Icon icon="mdi:android" className="size-5" />
                                <span>Download Beta v1</span>
                            </div>
                        </a>
                        <button className="flex items-center justify-center gap-3 bg-transparent border border-white/10 text-white font-bold text-xs uppercase tracking-widest h-14 px-10 rounded-xl hover:bg-zinc-900 transition-all active:scale-95 hover:border-white/20">
                            <Icon icon="mdi:apple" className="size-5 text-zinc-500" />
                            <span>iOS Coming Soon</span>
                        </button>
                    </div>
                </ScrollAnimation>

                <ScrollAnimation type="fade" delay={1200}>
                    <div className="mt-12 flex items-center gap-4 text-zinc-500 text-[10px] font-bold uppercase tracking-widest">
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
                        <p>No account required. <span className="text-white">100% Free</span> Forever.</p>
                    </div>
                </ScrollAnimation>
            </div>

            {/* Right Phone Mockup & Spatial Telemetry */}
            <div className="w-full lg:w-[60%] relative flex justify-center lg:justify-end mt-12 lg:mt-0 perspective-2000">

                {/* Floating Telemetry Tags (React to Mouse) */}
                <div
                    className="absolute top-[15%] left-[0%] z-30 transition-transform duration-700 ease-out hidden sm:block"
                    style={{ transform: `translate(${mousePos.x * -1.2}px, ${mousePos.y * -1.2}px)` }}
                >
                    <div className="bg-zinc-900/40 backdrop-blur-xl border border-white/10 p-4 rounded-2xl flex flex-col gap-1 shadow-2xl">
                        <div className="flex items-center gap-2">
                            <div className="size-1.5 bg-primary rounded-full animate-pulse" />
                            <span className="text-[8px] font-bold text-zinc-500 uppercase tracking-wide">Live Sync</span>
                        </div>
                        <div className="text-sm font-bold text-white">Data Connected</div>
                        <div className="w-full h-1 bg-white/5 rounded-full mt-2 overflow-hidden">
                            <div className="w-[85%] h-full bg-primary" />
                        </div>
                    </div>
                </div>

                <div
                    className="absolute bottom-[25%] right-[75%] z-30 transition-transform duration-500 ease-out hidden sm:block"
                    style={{ transform: `translate(${mousePos.x * 1.5}px, ${mousePos.y * 1.5}px)` }}
                >
                    <div className="bg-primary/95 text-black p-4 rounded-2xl shadow-[0_0_30px_rgba(182,240,156,0.4)] flex items-center gap-4">
                        <Icon icon="solar:chart-bold" className="size-6" />
                        <div>
                            <div className="text-[8px] font-black uppercase tracking-widest opacity-60">Insight</div>
                            <div className="text-sm font-black uppercase tracking-tight">Level Up</div>
                        </div>
                    </div>
                </div>

                {/* Phone Container with Spatial Depth */}
                <div className="relative group p-12">
                    {/* Spatial Background Glow */}
                    <div className="absolute inset-0 bg-primary/5 blur-[120px] rounded-full animate-pulse-slow scale-150" />

                    <div
                        className="relative w-[300px] sm:w-[340px] h-[660px] bg-[#0a0a0a] rounded-[3.5rem] border-[10px] border-[#1e1e1e] shadow-2xl transition-transform duration-[400ms] ease-out overflow-hidden z-10"
                        style={{
                            transform: `rotateY(${mousePos.x * 0.8}deg) rotateX(${mousePos.y * -0.8}deg) rotate(8deg)`,
                            boxShadow: `
                                ${-mousePos.x * 2}px ${-mousePos.y * 2 + 30}px 80px -20px rgba(0,0,0,0.8),
                                ${-mousePos.x}px ${-mousePos.y}px 0px 1px rgba(255,255,255,0.05)
                            `
                        }}
                    >
                        {/* Mock App Interface (LiftNode OS) */}
                        <div className="absolute inset-0 bg-black flex flex-col pt-8 no-scrollbar overflow-y-auto pb-32">
                            <div className="px-6 flex items-center justify-between mb-8 flex-shrink-0">
                                <div className="text-[8px] font-black text-zinc-500 tracking-[0.3em] uppercase">System v3.0</div>
                                <div className="flex gap-1.5 items-center">
                                    <div className="size-1 bg-zinc-700 rounded-full" />
                                    <div className="size-1 bg-zinc-700 rounded-full" />
                                    <div className="size-1 bg-primary rounded-full animate-pulse" />
                                </div>
                            </div>

                            <div className="px-6 space-y-8 flex-1">
                                <div className="space-y-2">
                                    <div className="text-[10px] font-bold text-primary uppercase tracking-wide">Current Session</div>
                                    <div className="text-3xl font-bold text-white leading-none">Push Day A</div>
                                </div>

                                <div className="bg-zinc-900/50 p-6 rounded-[2rem] border border-white/5 space-y-6">
                                    <div className="flex justify-between items-center">
                                        <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Bench Press</div>
                                        <div className="text-primary font-black text-xs">SET 04</div>
                                    </div>
                                    <div className="flex items-center justify-center py-4">
                                        <div className="text-6xl font-black text-white tracking-widest">100</div>
                                        <div className="text-xl font-bold text-zinc-600 ml-2 mt-4">KG</div>
                                    </div>
                                    <div className="w-full h-1.5 bg-zinc-800 rounded-full">
                                        <div className="w-[65%] h-full bg-primary rounded-full shadow-[0_0_10px_rgba(182,240,156,0.5)]" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 text-center">
                                    <div className="p-4 bg-zinc-900/30 rounded-2xl border border-white/5">
                                        <div className="text-[8px] font-black text-zinc-600 uppercase tracking-widest mb-1">Heart Rate</div>
                                        <div className="text-xl font-black text-white">142</div>
                                    </div>
                                    <div className="p-4 bg-zinc-900/30 rounded-2xl border border-white/5">
                                        <div className="text-[8px] font-black text-zinc-600 uppercase tracking-widest mb-1">Duration</div>
                                        <div className="text-xl font-black text-white">42:15</div>
                                    </div>
                                </div>

                                {/* Additional Content to trigger scroll */}
                                <div className="bg-zinc-900/30 p-6 rounded-[2rem] border border-white/5 space-y-4">
                                    <div className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Upcoming Sets</div>
                                    {[1, 2].map((i) => (
                                        <div key={i} className="flex justify-between items-center opacity-50">
                                            <div className="text-xs font-bold text-white">Set {i + 4}</div>
                                            <div className="text-xs text-zinc-500">100kg x 12</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Bottom CTA Mock - Fixed position via parent relative or just absolute at bottom of phone */}
                            <div className="absolute bottom-10 left-6 right-6 z-20">
                                <div className="w-full h-14 bg-white rounded-2xl flex items-center justify-center text-black font-bold text-sm shadow-2xl">
                                    Finish Workout
                                </div>
                            </div>
                        </div>

                        {/* Screen Glare & Lighting */}
                        <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-white/10 to-transparent pointer-events-none skew-x-12 translate-x-10" />
                        <div className="absolute inset-0 bg-gradient-to-tr from-primary/5 to-transparent pointer-events-none" />
                    </div>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -bottom-10 -right-10 text-[250px] font-black text-white/[0.02] select-none leading-none -z-20">
                    LN
                </div>
            </div>
        </section>
    );
}

