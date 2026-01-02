'use client';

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
                        Main Features
                    </h2>
                    <p className="text-zinc-400 max-w-xl mx-auto">
                        Everything you need to track your workouts effectively—no cloud, no account, no ads.
                    </p>
                </ScrollAnimation>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[280px]">
                {/* Feature 1: Smart Workout Logger (Large) */}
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
                                    <div className="flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full">
                                        <div className="size-1.5 bg-primary rounded-full animate-pulse" />
                                        <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Real-time</span>
                                    </div>
                                </div>

                                <h3 className="text-2xl font-bold mb-3 text-white">Smart Workout Logger</h3>
                                <p className="text-zinc-400 text-sm mb-8 max-w-sm">
                                    Log your workouts in real-time with exercise selection, set/rep/weight tracking, and mark personal records (PRs). Auto-saves with detailed metrics.
                                </p>

                                <div className="relative mt-auto w-full max-w-md">
                                    <div className="bg-background rounded-xl p-5 border border-zinc-800 shadow-xl transform group-hover:-translate-y-2 transition-transform duration-500">
                                        <div className="flex items-center justify-between mb-4">
                                            <span className="text-xs font-bold text-zinc-500">Set 2</span>
                                            <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded">PR! 🏆</span>
                                        </div>
                                        <div className="grid grid-cols-3 gap-3">
                                            <div className="space-y-1">
                                                <div className="text-[10px] text-zinc-500">Previous</div>
                                                <div className="text-lg font-bold text-zinc-400">100kg</div>
                                            </div>
                                            <div className="space-y-1">
                                                <div className="text-[10px] text-zinc-500">Weight</div>
                                                <div className="text-lg font-bold text-white">105</div>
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

                {/* Feature 2: Exercise Library */}
                <ScrollAnimation type="slide-up" delay={100} className="md:col-span-4 md:row-span-1">
                    <TiltCard className="h-full">
                        <div className="h-full bg-card rounded-3xl p-6 border border-white/5 relative overflow-hidden group hover:border-white/10 transition-colors">
                            <div className="flex flex-col h-full">
                                <div className="p-2.5 bg-primary/10 rounded-xl text-primary w-fit mb-4">
                                    <Icon icon="solar:book-2-bold" className="size-5" />
                                </div>
                                <h3 className="text-lg font-bold mb-2 text-white">Exercise Library</h3>
                                <p className="text-zinc-500 text-sm mb-4">100+ exercises across 20 muscle groups. Create custom exercises too.</p>
                                <div className="mt-auto flex flex-wrap gap-2">
                                    {['Chest', 'Back', 'Legs', 'Arms', '+16'].map((muscle, i) => (
                                        <span key={i} className={`text-[10px] font-bold px-2.5 py-1 rounded-full ${i === 4 ? 'bg-primary/20 text-primary' : 'bg-zinc-800 text-zinc-400'}`}>
                                            {muscle}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </TiltCard>
                </ScrollAnimation>

                {/* Feature 3: Rest Timer */}
                <ScrollAnimation type="slide-up" delay={200} className="md:col-span-4 md:row-span-1">
                    <TiltCard className="h-full">
                        <div className="h-full bg-card rounded-3xl p-6 border border-white/5 relative overflow-hidden group hover:border-white/10 transition-colors">
                            <div className="flex flex-col h-full">
                                <h3 className="text-lg font-bold mb-2 text-white">Intelligent Rest Timer</h3>
                                <p className="text-zinc-500 text-sm mb-4">Quick presets: 30s, 60s, 90s, 120s, 180s</p>
                                <div className="mt-auto w-full h-auto">
                                    <RestTimerCard />
                                </div>
                            </div>
                        </div>
                    </TiltCard>
                </ScrollAnimation>

                {/* Feature 4: Privacy-First & Offline */}
                <ScrollAnimation type="slide-up" delay={300} className="md:col-span-12 md:row-span-1">
                    <TiltCard className="h-full">
                        <div className="h-full bg-card rounded-3xl p-8 border border-white/5 relative overflow-hidden group hover:border-white/10 transition-all duration-300">
                            <div className="flex flex-col md:flex-row justify-between items-center gap-8 h-full">
                                <div className="max-w-md">
                                    <div className="flex items-center gap-2 mb-3">
                                        <Icon icon="solar:shield-check-bold" className="text-primary size-5" />
                                        <span className="text-sm font-semibold text-zinc-400">Privacy-First</span>
                                    </div>
                                    <h3 className="text-2xl font-bold mb-3 text-white">100% Offline & Secure</h3>
                                    <p className="text-zinc-400 text-sm">
                                        All data stored locally on your device. No login required, no cloud sync, no tracking, no ads—complete privacy and blazing fast performance.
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

            {/* Additional Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
                {[
                    { icon: 'solar:chart-2-bold', title: 'Performance Dashboard', desc: 'Bento-grid home with streak, volume charts, and activity feed' },
                    { icon: 'solar:history-bold', title: 'Advanced History', desc: 'Filter by muscle, date, or keyword search' },
                    { icon: 'solar:user-bold', title: 'Profile & Achievements', desc: 'Track total workouts, PRs, and completion rate' },
                    { icon: 'solar:settings-bold', title: 'Customizable', desc: 'Weight units, haptic feedback, and theme options' }
                ].map((feature, i) => (
                    <ScrollAnimation key={i} type="fade" delay={400 + i * 100}>
                        <div className="bg-card/50 rounded-2xl p-5 border border-white/5 hover:border-white/10 transition-colors h-full">
                            <Icon icon={feature.icon} className="size-5 text-primary mb-3" />
                            <h4 className="text-sm font-bold text-white mb-1">{feature.title}</h4>
                            <p className="text-xs text-zinc-500">{feature.desc}</p>
                        </div>
                    </ScrollAnimation>
                ))}
            </div>
        </section>
    );
}
