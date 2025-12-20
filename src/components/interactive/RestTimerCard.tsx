"use client";

import React, { useState, useEffect } from 'react';

/**
 * RestTimerCard Component
 * Stateful countdown timer with SVG progress circle.
 */
export default function RestTimerCard() {
    const TOTAL_TIME = 90;
    const [timeLeft, setTimeLeft] = useState(TOTAL_TIME);

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft((prev) => (prev > 0 ? prev - 1 : TOTAL_TIME));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    // SVG Circumference is 283 (2 * pi * 45)
    const progress = (timeLeft / TOTAL_TIME) * 283;

    return (
        <div className="h-full bg-card rounded-3xl p-6 border border-white/5 flex flex-col items-center justify-center relative overflow-hidden hover:border-white/10 transition-colors">
            <h3 className="absolute top-6 left-6 text-lg font-bold text-white">Rest Timer</h3>

            <div className="relative size-32 mt-6 flex items-center justify-center">
                <svg viewBox="0 0 100 100" className="size-full -rotate-90">
                    <circle
                        r="45"
                        cx="50"
                        cy="50"
                        fill="none"
                        stroke="#27272A"
                        strokeWidth="8"
                    />
                    <circle
                        r="45"
                        cx="50"
                        cy="50"
                        fill="none"
                        stroke="#22D3EE"
                        className="drop-shadow-[0_0_8px_rgba(34,211,238,0.5)] transition-[stroke-dashoffset] duration-1000 linear"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray="283"
                        strokeDashoffset={283 - progress}
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-3xl font-mono font-bold tracking-tighter text-white">
                        {formatTime(timeLeft)}
                    </span>
                </div>
            </div>

            <div className="mt-4 flex gap-2">
                <button
                    onClick={() => setTimeLeft(prev => prev + 15)}
                    className="px-3 py-1 bg-zinc-800 rounded-full text-xs text-zinc-300 hover:bg-zinc-700 transition active:scale-95"
                >
                    +15s
                </button>
                <button
                    onClick={() => setTimeLeft(prev => Math.max(0, prev - 15))}
                    className="px-3 py-1 bg-zinc-800 rounded-full text-xs text-zinc-300 hover:bg-zinc-700 transition active:scale-95"
                >
                    -15s
                </button>
            </div>
        </div>
    );
}
