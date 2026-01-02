"use client";

import React from 'react';
import Icon from '@/components/ui/Icon';
import ScrollAnimation from '@/components/ui/ScrollAnimations';

/**
 * TechStack Component
 * Showcases the technology and design philosophy behind LiftNode.
 */
export default function SystemInsights() {
    const techStack = [
        {
            category: "Frontend (Mobile)",
            items: [
                { name: "Flutter", desc: "Cross-Platform UI Framework" },
                { name: "Dart", desc: "Programming Language" },
                { name: "Provider", desc: "Reactive State Management" }
            ]
        },
        {
            category: "Backend",
            items: [
                { name: "shared_preferences", desc: "Local Data Persistence" },
                { name: "Offline-First", desc: "No Server Required" }
            ]
        },
        {
            category: "Design & Other",
            items: [
                { name: "Figma", desc: "UI/UX Design" },
                { name: "fl_chart", desc: "Interactive Charts Library" },
                { name: "Lucide Icons", desc: "Modern Icon System" },
                { name: "Google Fonts", desc: "Premium Typography" }
            ]
        }
    ];

    const designPhilosophy = [
        { icon: "solar:moon-bold", label: "Dark Mode", desc: "Premium dark-mode UI" },
        { icon: "solar:palette-bold", label: "Neon Accents", desc: "Signature green glow" },
        { icon: "solar:layers-bold", label: "Glassmorphism", desc: "Modern card effects" },
        { icon: "solar:magic-stick-3-bold", label: "Micro-animations", desc: "Smooth transitions" }
    ];

    return (
        <section id="insights" className="py-32 px-6 bg-zinc-950/50 border-y border-white/5 relative overflow-hidden">
            {/* Background Grid Pattern */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
                style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

                    {/* Left side: Tech Stack */}
                    <div className="space-y-8">
                        <ScrollAnimation type="slide-right">
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 border border-primary/20 rounded-full mb-6">
                                <div className="size-1.5 bg-primary rounded-full animate-pulse" />
                                <span className="text-[10px] font-black text-primary uppercase tracking-[0.2em]">Built With</span>
                            </div>
                            <h2 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tighter mb-6 leading-none">
                                Tech <br /> <span className="text-zinc-600">Stack.</span>
                            </h2>
                        </ScrollAnimation>

                        <div className="space-y-6">
                            {techStack.map((category, i) => (
                                <ScrollAnimation key={i} type="fade" delay={i * 100}>
                                    <div className="p-5 bg-zinc-900/40 border border-white/5 rounded-2xl">
                                        <div className="text-[10px] font-black text-primary uppercase tracking-widest mb-4">{category.category}</div>
                                        <div className="space-y-3">
                                            {category.items.map((item, j) => (
                                                <div key={j} className="flex items-center justify-between">
                                                    <span className="text-sm font-bold text-white">{item.name}</span>
                                                    <span className="text-xs text-zinc-500">{item.desc}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </ScrollAnimation>
                            ))}
                        </div>
                    </div>

                    {/* Right side: Design Philosophy */}
                    <div className="space-y-8">
                        <ScrollAnimation type="slide-left">
                            <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full mb-6">
                                <Icon icon="solar:palette-bold" className="size-3 text-zinc-400" />
                                <span className="text-[10px] font-black text-zinc-400 uppercase tracking-[0.2em]">Aesthetics</span>
                            </div>
                            <h2 className="text-4xl sm:text-5xl font-black text-white uppercase tracking-tighter mb-6 leading-none">
                                Design <br /> <span className="text-zinc-600">Philosophy.</span>
                            </h2>
                            <p className="text-zinc-500 text-sm font-medium leading-relaxed max-w-md">
                                LiftNode features a premium dark-mode UI with responsive layouts for all screen sizes.
                            </p>
                        </ScrollAnimation>

                        <div className="grid grid-cols-2 gap-4">
                            {designPhilosophy.map((item, i) => (
                                <ScrollAnimation key={i} type="scale" delay={200 + i * 100}>
                                    <div className="p-5 bg-zinc-900/40 border border-white/5 rounded-2xl group hover:border-primary/20 transition-colors">
                                        <Icon icon={item.icon} className="size-6 text-primary mb-3 group-hover:scale-110 transition-transform" />
                                        <div className="text-sm font-bold text-white mb-1">{item.label}</div>
                                        <p className="text-xs text-zinc-500">{item.desc}</p>
                                    </div>
                                </ScrollAnimation>
                            ))}
                        </div>

                        {/* Roadmap Preview */}
                        <ScrollAnimation type="fade" delay={600}>
                            <div className="p-5 bg-zinc-900/40 border border-white/5 rounded-2xl">
                                <div className="text-[10px] font-black text-zinc-600 uppercase tracking-widest mb-4">Roadmap</div>
                                <div className="space-y-2">
                                    {['Cloud sync (optional)', 'Progress photos', 'Workout templates', 'Export to CSV', 'Apple Watch / WearOS'].map((item, i) => (
                                        <div key={i} className="flex items-center gap-2 text-xs text-zinc-500">
                                            <div className="size-1.5 bg-zinc-700 rounded-full" />
                                            <span>{item}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </ScrollAnimation>
                    </div>

                </div>
            </div>

            {/* Bottom Status Line */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex items-center gap-4 text-[8px] font-bold text-zinc-700 uppercase tracking-[0.5em] pb-8">
                <span>Built_With_Flutter</span>
                <div className="w-12 h-px bg-zinc-800" />
                <span>Offline_First</span>
            </div>
        </section>
    );
}
