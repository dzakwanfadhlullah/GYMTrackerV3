import React from 'react';
import Icon from '@/components/ui/Icon';
import FadeIn from '@/components/ui/FadeIn';
import RestTimerCard from '@/components/interactive/RestTimerCard';
import InteractivePlateMath from '@/components/interactive/InteractivePlateMath';
import ConsistencyGrid from '@/components/interactive/ConsistencyGrid';

/**
 * Features Component
 * Grid displaying app features and interactive demos.
 */
export default function Features() {
    return (
        <section id="features" className="py-20 px-4 sm:px-6 max-w-5xl mx-auto">
            <div className="mb-12">
                <FadeIn>
                    <h2 className="text-3xl font-bold font-heading mb-4 text-white">
                        Engineered for Performance
                    </h2>
                    <p className="text-zinc-400 max-w-xl">
                        Every interaction is designed to minimize friction between your set and your data.
                    </p>
                </FadeIn>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 auto-rows-[minmax(180px,auto)]">
                {/* Feature 1: Frictionless Logging */}
                <FadeIn delay={0}>
                    <div className="h-full md:col-span-2 md:row-span-2 bg-card rounded-3xl p-6 border border-white/5 relative overflow-hidden group hover:border-white/10 transition-colors">
                        <div className="absolute top-0 right-0 p-6 opacity-50 group-hover:opacity-100 transition-opacity">
                            <Icon icon="solar:pen-new-square-bold" className="size-8 text-primary" />
                        </div>
                        <h3 className="text-xl font-bold mb-2 text-white">Frictionless Logging</h3>
                        <p className="text-zinc-400 text-sm mb-8 max-w-xs">
                            Smart fields auto-fill previous weights. Just focus on the reps.
                        </p>

                        {/* Interactive Preview Mock */}
                        <div className="relative mt-auto">
                            <div className="bg-background rounded-xl p-4 border border-zinc-800 shadow-xl max-w-sm mx-auto transform group-hover:-translate-y-2 transition-transform duration-500">
                                <div className="flex items-center justify-between mb-4">
                                    <span className="text-xs font-bold text-zinc-500 uppercase tracking-wider">
                                        Set 2
                                    </span>
                                    <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded">
                                        Active
                                    </span>
                                </div>
                                <div className="flex gap-3">
                                    <div className="flex-1 bg-input rounded-lg p-3 border border-transparent opacity-50">
                                        <div className="text-[10px] text-zinc-500 uppercase mb-1">Previous</div>
                                        <div className="text-lg font-mono text-zinc-400">100kg</div>
                                    </div>
                                    <div className="flex-1 bg-input rounded-lg p-3 border border-transparent">
                                        <div className="text-[10px] text-zinc-500 uppercase mb-1">Weight</div>
                                        <div className="text-lg font-mono text-white">100</div>
                                    </div>
                                    <div className="flex-1 bg-input rounded-lg p-3 border border-primary shadow-[0_0_10px_rgba(182,240,156,0.15)] relative">
                                        <div className="text-[10px] text-zinc-500 uppercase mb-1">Reps</div>
                                        <div className="text-lg font-mono text-white flex items-center">
                                            12
                                            <div className="w-0.5 h-5 bg-primary ml-1 animate-pulse" />
                                        </div>
                                    </div>
                                </div>
                                <div className="mt-4 pt-3 border-t border-zinc-800 flex justify-between text-xs text-zinc-600">
                                    <span>1</span>
                                    <span>2</span>
                                    <span>3</span>
                                    <span>4</span>
                                    <span className="text-primary font-bold">Next</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </FadeIn>

                {/* Feature 2: Rest Timer */}
                <FadeIn delay={100}>
                    <RestTimerCard />
                </FadeIn>

                {/* Feature 3: Plate Math */}
                <FadeIn delay={200}>
                    <InteractivePlateMath />
                </FadeIn>

                {/* Feature 4: Consistency Grid */}
                <FadeIn delay={300}>
                    <ConsistencyGrid />
                </FadeIn>
            </div>
        </section>
    );
}
