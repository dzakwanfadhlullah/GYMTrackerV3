import React from 'react';
import Icon from '@/components/ui/Icon';
import FadeIn from '@/components/ui/FadeIn';

/**
 * Pricing Component
 * Displays subscription tiers with feature comparison.
 */
export default function Pricing() {
    return (
        <section id="pricing" className="py-24 px-6 max-w-4xl mx-auto">
            <div className="text-center mb-16">
                <FadeIn>
                    <h2 className="text-3xl font-bold font-heading mb-4 text-white">Simple, Transparent Pricing</h2>
                    <p className="text-zinc-400">One cup of coffee a month. Cancel anytime.</p>
                </FadeIn>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-start">
                {/* Tier 1: Spotter */}
                <FadeIn delay={100}>
                    <div className="bg-card p-8 rounded-3xl border border-white/5 flex flex-col h-full hover:border-white/20 transition-all hover:-translate-y-2 duration-300">
                        <h3 className="text-xl font-bold text-zinc-300 mb-2">Spotter</h3>
                        <div className="flex items-baseline gap-1 mb-6">
                            <span className="text-4xl font-bold text-white">$0</span>
                            <span className="text-zinc-500">/ forever</span>
                        </div>
                        <p className="text-zinc-400 text-sm mb-8 pb-8 border-b border-zinc-800">
                            Essential tracking for the casual lifter. No ads, ever.
                        </p>
                        <ul className="space-y-4 mb-8 flex-1">
                            {[
                                { text: "Unlimited Workouts", included: true },
                                { text: "Rest Timer", included: true },
                                { text: "Basic Stats", included: true },
                                { text: "Cloud Sync", included: false }
                            ].map((feature, i) => (
                                <li key={i} className={`flex items-center gap-3 text-sm ${feature.included ? 'text-zinc-300' : 'text-zinc-500 line-through'}`}>
                                    <Icon
                                        icon={feature.included ? "solar:check-circle-bold" : "solar:close-circle-linear"}
                                        className={`size-5 ${feature.included ? 'text-zinc-600' : 'text-zinc-800'}`}
                                    />
                                    {feature.text}
                                </li>
                            ))}
                        </ul>
                        <button className="w-full py-4 rounded-xl border border-zinc-700 font-bold hover:bg-zinc-800 transition text-white active:scale-95">
                            Get Started Free
                        </button>
                    </div>
                </FadeIn>

                {/* Tier 2: Olympian (Featured) */}
                <FadeIn delay={200}>
                    <div className="bg-card p-8 rounded-3xl border-2 border-primary relative flex flex-col h-full shadow-[0_0_30px_-5px_rgba(182,240,156,0.15)] hover:shadow-[0_0_50px_-10px_rgba(182,240,156,0.3)] transition-all hover:-translate-y-2 duration-300">
                        <div className="absolute top-0 right-0 bg-primary text-black text-xs font-bold px-3 py-1 rounded-bl-xl rounded-tr-lg">
                            BEST VALUE
                        </div>
                        <h3 className="text-xl font-bold text-white mb-2">Olympian</h3>
                        <div className="flex items-baseline gap-1 mb-6">
                            <span className="text-4xl font-bold text-primary">$4.99</span>
                            <span className="text-zinc-500">/ month</span>
                        </div>
                        <p className="text-zinc-400 text-sm mb-8 pb-8 border-b border-zinc-800">
                            Power user features for serious progression tracking.
                        </p>
                        <ul className="space-y-4 mb-8 flex-1">
                            {["Unlimited Routines", "Cloud Sync & Backup", "CSV Data Export", "Advanced Analytics", "Plate Calculator"].map((feature, i) => (
                                <li key={i} className="flex items-center gap-3 text-white text-sm">
                                    <Icon icon="solar:check-circle-bold" className="text-primary size-5" />
                                    {feature}
                                </li>
                            ))}
                        </ul>
                        <button className="w-full py-4 rounded-xl bg-primary font-bold text-black hover:bg-primary/90 transition shadow-lg shadow-primary/20 active:scale-95">
                            Start 7-Day Trial
                        </button>
                    </div>
                </FadeIn>
            </div>
        </section>
    );
}
