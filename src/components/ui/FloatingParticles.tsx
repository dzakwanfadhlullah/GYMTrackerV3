"use client";

import React, { useEffect, useState } from 'react';

/**
 * FloatingParticles Component
 * Creates a subtle background layer with animated orbs and dots for depth.
 */
export default function FloatingParticles() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <div className="fixed inset-0 pointer-events-none -z-20 overflow-hidden">
            {/* Ambient Orbs */}
            <div className="absolute top-[10%] left-[-10%] w-[40vw] h-[40vw] bg-primary/5 blur-[120px] rounded-full animate-pulse-slow" />
            <div className="absolute bottom-[20%] right-[-5%] w-[30vw] h-[30vw] bg-primary/5 blur-[100px] rounded-full animate-pulse-slow dela-1000" />

            {/* Floating Particles */}
            <div className="absolute inset-0">
                {Array.from({ length: 15 }).map((_, i) => (
                    <div
                        key={i}
                        className="absolute w-1 h-1 bg-primary/20 rounded-full animate-float"
                        style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDuration: `${10 + Math.random() * 20}s`,
                            animationDelay: `${Math.random() * 5}s`,
                            opacity: 0.1 + Math.random() * 0.3,
                        }}
                    />
                ))}
            </div>

            {/* Subtle Gradient Overlays */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background" />
        </div>
    );
}
