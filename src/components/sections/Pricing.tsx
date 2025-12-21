"use client";

import React, { useState, useRef } from 'react';
import Icon from '@/components/ui/Icon';
import ScrollAnimation from '@/components/ui/ScrollAnimations';

/**
 * Pricing Component
 * Premium tier comparison with magnetic CTA.
 */
export default function Pricing() {
    const [magneticPos, setMagneticPos] = useState({ x: 0, y: 0 });
    const btnRef = useRef<HTMLButtonElement>(null);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!btnRef.current) return;
        const btn = btnRef.current.getBoundingClientRect();
        const centerX = btn.left + btn.width / 2;
        const centerY = btn.top + btn.height / 2;
        const dist = Math.sqrt(Math.pow(e.clientX - centerX, 2) + Math.pow(e.clientY - centerY, 2));

        if (dist < 100) {
            setMagneticPos({ x: (e.clientX - centerX) * 0.3, y: (e.clientY - centerY) * 0.3 });
        } else {
            setMagneticPos({ x: 0, y: 0 });
        }
    };

    return (
        <section id="pricing" className="py-24 px-6 max-w-5xl mx-auto">
            <div className="flex flex-col items-center text-center mb-16">
                <ScrollAnimation type="slide-up">
                    <h2 className="text-3xl sm:text-5xl font-bold text-white mb-4">
                        Simple, Transparent Pricing
                    </h2>
                    <p className="text-zinc-400 max-w-md">
                        One cup of coffee a month. Cancel anytime.
                    </p>
                </ScrollAnimation>
            </div>

            <div className="grid md:grid-cols-2 gap-6 items-stretch">
                {/* Tier 1: Spotter (Free) */}
                <ScrollAnimation type="slide-right">
                    <div className="bg-card p-8 rounded-3xl border border-white/5 flex flex-col h-full hover:border-white/10 transition-all duration-300 group">
                        <h3 className="text-xl font-bold text-white mb-2">Spotter</h3>
                        <div className="flex items-baseline gap-2 mb-6">
                            <span className="text-4xl font-bold text-white">$0</span>
                            <span className="text-zinc-500">/ forever</span>
                        </div>
                        <p className="text-zinc-400 text-sm mb-8 pb-6 border-b border-zinc-800">
                            Essential tracking for the casual lifter. No ads, ever.
                        </p>

                        <ul className="space-y-4 mb-8 flex-1">
                            {[
                                { text: "Unlimited Workouts", included: true },
                                { text: "Basic Metrics", included: true },
                                { text: "Rest Timer", included: true },
                                { text: "Cloud Sync", included: false }
                            ].map((feature, i) => (
                                <li key={i} className={`flex items-center gap-3 text-sm ${feature.included ? 'text-zinc-300' : 'text-zinc-600'}`}>
                                    <Icon
                                        icon={feature.included ? "solar:check-circle-bold" : "solar:close-circle-linear"}
                                        className={`size-5 ${feature.included ? 'text-zinc-500' : 'text-zinc-700'}`}
                                    />
                                    {feature.text}
                                </li>
                            ))}
                        </ul>

                        <button className="w-full h-14 rounded-2xl border border-zinc-700 font-semibold text-white hover:bg-zinc-800 transition-all active:scale-95">
                            Get Started Free
                        </button>
                    </div>
                </ScrollAnimation>

                {/* Tier 2: Olympian (Featured) */}
                <ScrollAnimation type="slide-left">
                    <div
                        onMouseMove={handleMouseMove}
                        onMouseLeave={() => setMagneticPos({ x: 0, y: 0 })}
                        className="bg-primary p-8 rounded-3xl relative flex flex-col h-full shadow-[0_0_40px_-10px_rgba(182,240,156,0.2)] hover:shadow-[0_0_60px_-10px_rgba(182,240,156,0.3)] transition-all duration-300 overflow-hidden"
                    >
                        <div className="absolute top-4 right-4 bg-black text-primary text-xs font-bold px-3 py-1 rounded-full">
                            Best Value
                        </div>

                        <h3 className="text-xl font-bold text-black mb-2">Olympian</h3>
                        <div className="flex items-baseline gap-2 mb-6">
                            <span className="text-4xl font-bold text-black">$4.99</span>
                            <span className="text-black/50">/ month</span>
                        </div>
                        <p className="text-black/60 text-sm mb-8 pb-6 border-b border-black/10">
                            Power user features for serious progression tracking.
                        </p>

                        <ul className="space-y-4 mb-8 flex-1">
                            {["Advanced Analytics", "Cloud Sync & Backup", "Plate Calculator", "CSV Data Export", "Priority Support"].map((feature, i) => (
                                <li key={i} className="flex items-center gap-3 text-black text-sm">
                                    <Icon icon="solar:check-circle-bold" className="text-black/40 size-5" />
                                    {feature}
                                </li>
                            ))}
                        </ul>

                        <button
                            ref={btnRef}
                            style={{ transform: `translate(${magneticPos.x}px, ${magneticPos.y}px)` }}
                            className="w-full h-14 rounded-2xl bg-black font-bold text-primary shadow-xl transition-all duration-200 active:scale-95 hover:shadow-2xl"
                        >
                            Start 7-Day Trial
                        </button>
                    </div>
                </ScrollAnimation>
            </div>
        </section>
    );
}
