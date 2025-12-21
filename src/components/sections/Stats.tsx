"use client";

import React, { useEffect, useState, useRef } from 'react';
import { useScrollReveal } from '@/hooks/useScrollReveal';
import ScrollAnimation from '@/components/ui/ScrollAnimations';

interface CountUpProps {
    end: number;
    duration?: number;
    suffix?: string;
    label: string;
}

/**
 * CountUp Component
 * Animates a number from 0 to end when it enters the viewport.
 */
function CountUp({ end, duration = 2000, suffix = "", label }: CountUpProps) {
    const [count, setCount] = useState(0);
    const { ref, isVisible } = useScrollReveal();
    const hasAnimated = useRef(false);

    useEffect(() => {
        if (isVisible && !hasAnimated.current) {
            hasAnimated.current = true;
            let startTimestamp: number | null = null;
            const step = (timestamp: number) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                setCount(Math.floor(progress * end));
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                }
            };
            window.requestAnimationFrame(step);
        }
    }, [isVisible, end, duration]);

    return (
        <div ref={ref} className="text-center">
            <div className="text-4xl sm:text-5xl font-bold text-white mb-2 font-mono">
                {count.toLocaleString()}{suffix}
            </div>
            <div className="text-zinc-500 text-sm font-semibold uppercase tracking-widest">
                {label}
            </div>
        </div>
    );
}

/**
 * Stats Component
 * A high-impact numbers section to build social proof and authority.
 */
export default function Stats() {
    const stats = [
        { end: 12000, suffix: "+", label: "Active Lifters" },
        { end: 850000, suffix: "+", label: "Sets Logged" },
        { end: 4.9, suffix: "/5", label: "App Store Rating", isFloat: true },
        { end: 98, suffix: "%", label: "Consistency Rate" }
    ];

    return (
        <section className="py-24 px-6 border-y border-white/5 bg-zinc-900/30 backdrop-blur-sm relative overflow-hidden">
            {/* Background Accent */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-primary/5 blur-[120px] rounded-full -z-10" />

            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                    {stats.map((stat, i) => (
                        <ScrollAnimation key={i} type="slide-up" delay={i * 100}>
                            <CountUp
                                end={stat.end}
                                suffix={stat.suffix}
                                label={stat.label}
                                duration={2500}
                            />
                        </ScrollAnimation>
                    ))}
                </div>
            </div>
        </section>
    );
}
