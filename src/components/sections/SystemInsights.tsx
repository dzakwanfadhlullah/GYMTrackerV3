"use client";

import React from 'react';
import Icon from '@/components/ui/Icon';
import ScrollAnimation from '@/components/ui/ScrollAnimations';

/**
 * SystemInsights Component
 * A technical visualization section showing the "engine" behind the app.
 */
export default function SystemInsights() {
    return (
        <section id="insights" className="py-32 px-6 bg-zinc-950/50 border-y border-white/5 relative overflow-hidden">
            {/* Background Grid Pattern */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

                    {/* Left side: Technical Specs */}
                    <div className="space-y-12">
                        <ScrollAnimation type="slide-right">
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full mb-6">
                                <div className="size-1.5 bg-primary rounded-full animate-pulse" />
                                <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Arch_Log_v3.2</span>
                            </div>
                            <h2 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tighter mb-6 leading-none">
                                The Neural <br /> <span className="text-zinc-600">Engine.</span>
                            </h2>
                            <p className="text-zinc-500 text-sm font-medium leading-relaxed max-w-md uppercase tracking-widest">
                                Proprietary data-processing layer that transcribes physical movement into actionable intelligence.
                                Optimized for low-latency feedback under high-stress conditions.
                            </p>
                        </ScrollAnimation>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                            {[
                                { label: "Data Pipeline", value: "256-bit AES", desc: "Encryption layer for bio-data" },
                                { label: "Sync Latency", value: "14ms Avg", desc: "Global node distribution" },
                                { label: "AI Models", value: "LLM-Optimized", desc: "Adaptive load calculation" },
                                { label: "Architecture", value: "Edge-First", desc: "Offline-capable processing" }
                            ].map((spec, i) => (
                                <ScrollAnimation key={i} type="fade" delay={i * 100}>
                                    <div className="p-6 bg-zinc-900/40 border border-white/5 rounded-2xl group hover:border-primary/20 transition-colors">
                                        <div className="text-[8px] font-black text-zinc-600 uppercase tracking-widest mb-2">{spec.label}</div>
                                        <div className="text-xl font-black text-white mb-2 tracking-tight uppercase">{spec.value}</div>
                                        <p className="text-[10px] text-zinc-500 font-medium uppercase">{spec.desc}</p>
                                    </div>
                                </ScrollAnimation>
                            ))}
                        </div>
                    </div>

                    {/* Right side: Schematic Visualization */}
                    <div className="relative aspect-square max-w-xl mx-auto w-full">
                        <ScrollAnimation type="blur" delay={400} className="h-full">
                            <div className="absolute inset-0 bg-primary/5 blur-[100px] rounded-full animate-pulse-slow" />

                            <div className="relative h-full flex items-center justify-center">
                                {/* SVG Schematic */}
                                <svg viewBox="0 0 400 400" className="w-[80%] h-[80%] text-primary/20 animate-spin-slow">
                                    <circle cx="200" cy="200" r="150" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="10 5" />
                                    <circle cx="200" cy="200" r="100" fill="none" stroke="currentColor" strokeWidth="1" />
                                    <circle cx="200" cy="200" r="180" fill="none" stroke="white" strokeWidth="0.2" opacity="0.1" />
                                </svg>

                                {/* Central Core */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-primary blur-2xl opacity-20 animate-pulse" />
                                        <div className="size-32 bg-zinc-900 border border-white/10 rounded-full flex items-center justify-center relative overflow-hidden group">
                                            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent" />
                                            <Icon icon="solar:bolt-circle-bold" className="size-12 text-primary animate-float-slow" />
                                        </div>
                                    </div>
                                </div>

                                {/* Pulse Rings */}
                                <div className="absolute size-[300px] border border-primary/20 rounded-full animate-ping opacity-20" style={{ animationDuration: '4s' }} />
                                <div className="absolute size-[400px] border border-white/5 rounded-full animate-ping opacity-10" style={{ animationDuration: '6s' }} />

                                {/* Floating Data Nodes */}
                                <div className="absolute top-0 right-[20%] p-3 bg-zinc-900 border border-white/5 rounded-xl shadow-2xl animate-float-badge">
                                    <div className="text-[8px] font-black text-zinc-600 mb-1">NODE_01</div>
                                    <div className="text-xs font-black text-primary">ENCRYPTED</div>
                                </div>
                                <div className="absolute bottom-[10%] left-[15%] p-3 bg-zinc-900 border border-white/5 rounded-xl shadow-2xl animate-float-badge delay-700">
                                    <div className="text-[8px] font-black text-zinc-600 mb-1">NODE_02</div>
                                    <div className="text-xs font-black text-primary">SYNC_OK</div>
                                </div>
                            </div>
                        </ScrollAnimation>
                    </div>

                </div>
            </div>

            {/* Bottom Protocol Line */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center gap-4 text-[8px] font-bold text-zinc-700 uppercase tracking-[0.5em] pb-8">
                <span>Core_Process_Initiated</span>
                <div className="w-12 h-px bg-zinc-800" />
                <span>Sector_7_Stable</span>
            </div>
        </section>
    );
}
