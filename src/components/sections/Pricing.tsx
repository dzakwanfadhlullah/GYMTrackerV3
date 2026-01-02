"use client";

import React from 'react';
import Icon from '@/components/ui/Icon';
import ScrollAnimation from '@/components/ui/ScrollAnimations';

/**
 * Pricing Component → Converted to "Why LiftNode" Comparison
 * Shows advantages over competitor apps
 */
export default function Pricing() {
    const comparisonData = [
        { feature: "100% Offline", liftnode: true, others: "Requires internet" },
        { feature: "No Account/Login", liftnode: true, others: "Mandatory signup" },
        { feature: "No Ads", liftnode: true, others: "Ad-supported" },
        { feature: "100+ Exercises", liftnode: true, others: "Limited free" },
        { feature: "20 Muscle Categories", liftnode: true, others: "Basic categories" },
        { feature: "Custom Exercises", liftnode: true, others: "Premium only" },
        { feature: "Free Forever", liftnode: true, others: "Subscription model" }
    ];

    return (
        <section id="pricing" className="py-24 px-6 max-w-5xl mx-auto">
            <div className="flex flex-col items-center text-center mb-16">
                <ScrollAnimation type="slide-up">
                    <h2 className="text-3xl sm:text-5xl font-bold text-white mb-4">
                        Why LiftNode?
                    </h2>
                    <p className="text-zinc-400 max-w-md">
                        See how LiftNode compares to other workout tracking apps.
                    </p>
                </ScrollAnimation>
            </div>

            <ScrollAnimation type="scale">
                <div className="bg-card rounded-3xl border border-white/5 overflow-hidden">
                    {/* Table Header */}
                    <div className="grid grid-cols-3 gap-4 p-6 border-b border-white/5 bg-zinc-900/50">
                        <div className="text-sm font-bold text-zinc-400 uppercase tracking-wider">Feature</div>
                        <div className="text-center">
                            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full">
                                <img src="/logo.png" alt="LiftNode" className="size-5 object-contain" />
                                <span className="text-sm font-bold text-primary">LiftNode</span>
                            </div>
                        </div>
                        <div className="text-sm font-bold text-zinc-500 uppercase tracking-wider text-center">Other Apps</div>
                    </div>

                    {/* Table Rows */}
                    <div className="divide-y divide-white/5">
                        {comparisonData.map((row, i) => (
                            <div key={i} className="grid grid-cols-3 gap-4 p-5 items-center hover:bg-white/[0.02] transition-colors">
                                <div className="text-sm font-medium text-white">{row.feature}</div>
                                <div className="flex justify-center">
                                    <div className="size-8 rounded-full bg-primary/20 flex items-center justify-center">
                                        <Icon icon="solar:check-circle-bold" className="size-5 text-primary" />
                                    </div>
                                </div>
                                <div className="text-center">
                                    <span className="text-sm text-zinc-500 flex items-center justify-center gap-2">
                                        <Icon icon="solar:close-circle-linear" className="size-4 text-red-400/60" />
                                        {row.others}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Bottom CTA */}
                    <div className="p-6 bg-gradient-to-r from-primary/5 to-transparent border-t border-white/5">
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                                <div className="size-2 bg-green-500 rounded-full animate-pulse" />
                                <span className="text-sm font-medium text-zinc-400">
                                    🟢 Beta v1 — Fully functional and ready for daily tracking
                                </span>
                            </div>
                            <a
                                href="/liftnode-beta-v1.apk"
                                download
                                className="flex items-center gap-2 bg-primary text-black font-bold text-sm px-6 py-3 rounded-xl hover:bg-white transition-colors active:scale-95"
                            >
                                <Icon icon="mdi:android" className="size-5" />
                                <span>Download Free</span>
                            </a>
                        </div>
                    </div>
                </div>
            </ScrollAnimation>
        </section>
    );
}
