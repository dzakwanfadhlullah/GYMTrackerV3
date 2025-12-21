import React from 'react';
import Icon from '@/components/ui/Icon';
import ScrollAnimation from '@/components/ui/ScrollAnimations';
import TiltCard from '@/components/ui/TiltCard';
import RestTimerCard from '@/components/interactive/RestTimerCard';
import InteractivePlateMath from '@/components/interactive/InteractivePlateMath';
import ConsistencyGrid from '@/components/interactive/ConsistencyGrid';

/**
 * Features Component
 * A clean Bento Grid arrangement of interactive modules and product features.
 */
export default function Features() {
    return (
        <section id="features" className="py-24 px-4 sm:px-6 max-w-6xl mx-auto overflow-hidden">
            <div className="mb-16 text-center">
                <ScrollAnimation type="slide-up">
                    <h2 className="text-3xl sm:text-5xl font-bold mb-4 text-white">
                        Beyond Just a Tracker
                    </h2>
                    <p className="text-zinc-400 max-w-xl mx-auto">
                        LiftNode isn't just a logging app. It's a digital ecosystem designed for total focus on your training.
                    </p>
                </ScrollAnimation>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[280px]">
                {/* Feature 1: Pro Logging (Large) */}
                <ScrollAnimation type="slide-up" className="md:col-span-8 md:row-span-2">
                    <TiltCard className="h-full">
                        <div className="h-full bg-card rounded-3xl p-8 border border-white/5 relative overflow-hidden group hover:border-white/10 transition-all duration-300">
                            {/* Subtle Glow */}
                            <div className="absolute -top-20 -right-20 size-48 bg-primary/5 blur-[60px] group-hover:bg-primary/10 transition-colors" />

                            <div className="relative z-10 flex flex-col h-full">
                                <div className="flex justify-between items-start mb-6">
                                    <div className="p-3 bg-primary/10 rounded-xl text-primary">
                                        <Icon icon="solar:pen-new-square-bold" className="size-6" />
                                    </div>
                                </div>

                                <h3 className="text-2xl font-bold mb-3 text-white">Pro-Level Workout Logging</h3>
                                <p className="text-zinc-400 text-sm mb-8 max-w-sm">
                                    Log every set, rep, and weight with ultra-efficient navigation. Spend less time on your screen, more time lifting.
                                </p>

                                <div className="relative mt-auto w-full max-w-md">
                                    <div className="bg-background rounded-xl p-5 border border-zinc-800 shadow-xl transform group-hover:-translate-y-2 transition-transform duration-500">
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="text-xs font-bold text-zinc-500">Set 2</span>
                                            <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded">Active</span>
                                        </div>
                                        <div className="grid grid-cols-3 gap-3">
                                            <div className="space-y-1">
                                                <div className="text-[10px] text-zinc-500">Previous</div>
                                                <div className="text-lg font-bold text-zinc-400">100kg</div>
                                            </div>
                                            <div className="space-y-1">
                                                <div className="text-[10px] text-zinc-500">Weight</div>
                                                <div className="text-lg font-bold text-white">100</div>
                                            </div>
                                            <div className="space-y-1">
                                                <div className="text-[10px] text-zinc-500">Reps</div>
                                                <div className="text-lg font-bold text-white flex items-center gap-1">
                                                    12 <div className="w-0.5 h-4 bg-primary animate-pulse" />
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </TiltCard>
                </ScrollAnimation>

                {/* Feature 2: Rest Timer */}
                <ScrollAnimation type="slide-up" delay={100} className="md:col-span-4 md:row-span-1">
                    <TiltCard className="h-full">
                        <div className="h-full bg-card rounded-3xl p-6 border border-white/5 relative overflow-hidden group hover:border-white/10 transition-colors">
                            <div className="flex flex-col h-full">
                                <h3 className="text-lg font-bold mb-2 text-white">Smart Rest Timer</h3>
                                <p className="text-zinc-500 text-sm mb-4">Auto-starts between sets.</p>
                                <div className="mt-auto w-full h-auto">
                                    <RestTimerCard />
                                </div>
                            </div>
                        </div>
                    </TiltCard>
                </ScrollAnimation>

                {/* Feature 3: Plate Calculator */}
                <ScrollAnimation type="slide-up" delay={200} className="md:col-span-4 md:row-span-1">
                    <TiltCard className="h-full">
                        <div className="h-full bg-card rounded-3xl p-6 border border-white/5 relative overflow-hidden group hover:border-white/10 transition-colors">
                            <div className="flex flex-col h-full">
                                <h3 className="text-lg font-bold mb-2 text-white">Plate Calculator</h3>
                                <p className="text-zinc-500 text-sm mb-4">Visual bar loading guide.</p>
                                <div className="mt-auto w-full h-auto">
                                    <InteractivePlateMath />
                                </div>
                            </div>
                        </div>
                    </TiltCard>
                </ScrollAnimation>

                {/* Feature 4: Cloud Sync */}
                <ScrollAnimation type="slide-up" delay={300} className="md:col-span-12 md:row-span-1">
                    <TiltCard className="h-full">
                        <div className="h-full bg-card rounded-3xl p-8 border border-white/5 relative overflow-hidden group hover:border-white/10 transition-all duration-300">
                            <div className="flex flex-col md:flex-row justify-between items-center gap-8 h-full">
                                <div className="max-w-md">
                                    <div className="flex items-center gap-2 mb-3">
                                        <Icon icon="solar:globus-bold" className="text-primary size-5" />
                                        <span className="text-sm font-semibold text-zinc-400">Seamless Sync</span>
                                    </div>
                                    <h3 className="text-2xl font-bold mb-3 text-white">Cloud Backup</h3>
                                    <p className="text-zinc-400 text-sm">
                                        Powered by Supabase. Your data is always synced and accessible across all your devices.
                                    </p>
                                </div>
                                <div className="flex-1 w-full group-hover:scale-105 transition-transform duration-500">
                                    <ConsistencyGrid />
                                </div>
                            </div>
                        </div>
                    </TiltCard>
                </ScrollAnimation>
            </div>
        </section>
    );
}
