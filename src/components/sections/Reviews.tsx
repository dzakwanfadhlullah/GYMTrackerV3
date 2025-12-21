"use client";

import React from 'react';
import Image from 'next/image';
import ScrollAnimation from '@/components/ui/ScrollAnimations';

const reviews = [
    { name: "Alex R.", role: "Powerlifter", text: "Finally an app that doesn't feel like a spreadsheet from 2005. The UX is unmatched.", img: "https://randomuser.me/api/portraits/men/32.jpg" },
    { name: "Sarah J.", role: "Fitness Coach", text: "The plate math and rest timers are game changers. My clients love the consistency grid.", img: "https://randomuser.me/api/portraits/women/44.jpg" },
    { name: "Marcus T.", role: "Bodybuilder", text: "Cleanest logging experience I've found after years of searching. Essential tool.", img: "https://randomuser.me/api/portraits/men/86.jpg" },
    { name: "Elena K.", role: "Crossfit Athlete", text: "The Dark Void theme actually makes me focus more in the gym. Extremely polished.", img: "https://randomuser.me/api/portraits/women/12.jpg" },
    { name: "David L.", role: "Hybrid Athlete", text: "Sync is flawless. Moving between my iPad and iPhone without missing a set.", img: "https://randomuser.me/api/portraits/men/55.jpg" },
];

/**
 * Reviews Component
 * Implementation of social proof with dual infinite horizontal scroll tickers.
 */
export default function Reviews() {
    return (
        <section id="reviews" className="py-20 bg-background relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 mb-12">
                <ScrollAnimation type="slide-up">
                    <h2 className="text-3xl font-bold text-white mb-2 font-heading">Built for Performance</h2>
                    <p className="text-zinc-500">Trusted by over 10,000 lifters worldwide.</p>
                </ScrollAnimation>
            </div>

            {/* Scrolling Tickers Wrapper */}
            <div className="relative">
                {/* Edge Fades */}
                <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
                <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />

                {/* Row 1: Leftward Scroll */}
                <div className="flex w-fit animate-scroll mb-6">
                    {[...reviews, ...reviews].map((review, i) => (
                        <div key={i} className="w-[300px] sm:w-[400px] flex-shrink-0 px-3">
                            <div className="h-full bg-zinc-900/50 backdrop-blur-sm border border-white/5 p-6 rounded-2xl hover:border-white/10 transition-colors">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="size-10 rounded-full border border-white/10 overflow-hidden relative">
                                        <Image src={review.img} alt={review.name} fill sizes="40px" className="object-cover" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-white leading-none">{review.name}</h4>
                                        <p className="text-[10px] text-zinc-500 font-medium uppercase mt-1">{review.role}</p>
                                    </div>
                                </div>
                                <p className="text-zinc-300 text-sm italic leading-relaxed">"{review.text}"</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Row 2: Rightward Scroll */}
                <div className="flex w-fit animate-scroll-reverse">
                    {[...reviews, ...reviews].reverse().map((review, i) => (
                        <div key={i} className="w-[300px] sm:w-[400px] flex-shrink-0 px-3">
                            <div className="h-full bg-zinc-900/50 backdrop-blur-sm border border-white/5 p-6 rounded-2xl hover:border-white/10 transition-colors">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="size-10 rounded-full border border-white/10 overflow-hidden relative">
                                        <Image src={review.img} alt={review.name} fill sizes="40px" className="object-cover" />
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-bold text-white leading-none">{review.name}</h4>
                                        <p className="text-[10px] text-zinc-500 font-medium uppercase mt-1">{review.role}</p>
                                    </div>
                                </div>
                                <p className="text-zinc-300 text-sm italic leading-relaxed">"{review.text}"</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
