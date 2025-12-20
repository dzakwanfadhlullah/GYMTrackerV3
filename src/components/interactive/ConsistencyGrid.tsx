"use client";

import React, { useState, useEffect } from 'react';

/**
 * ConsistencyGrid Component
 * Purely visual 365-day activity grid (Tooltips removed per V3.2 spec).
 * Uses local state to prevent hydration mismatches from Math.random().
 */
export default function ConsistencyGrid() {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Render an empty grid of same dimensions or a static placeholder during SSR
    // to prevent hydration mismatch while preserving layout.
    if (!mounted) {
        return (
            <div className="md:col-span-3 bg-card rounded-3xl p-6 border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 relative">
                <div className="animate-pulse">
                    <div className="h-7 w-48 bg-zinc-800 rounded mb-1" />
                    <div className="h-5 w-64 bg-zinc-900 rounded" />
                </div>
                <div className="flex gap-1">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <div key={i} className="grid grid-rows-7 gap-1">
                            {Array.from({ length: 7 }).map((_, j) => (
                                <div key={j} className="size-3 rounded-sm bg-zinc-900" />
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className="md:col-span-3 bg-card rounded-3xl p-6 border border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 hover:border-white/10 transition-colors relative">
            <div>
                <h3 className="text-xl font-bold mb-1 text-white">365 Days of Iron</h3>
                <p className="text-zinc-400 text-sm">Consistency is the only magic pill.</p>
            </div>

            <div className="flex gap-1 overflow-x-auto pb-2 sm:pb-0 max-w-full no-scrollbar">
                {Array.from({ length: 12 }).map((_, i) => (
                    <div
                        key={i}
                        className={`grid grid-rows-7 gap-1 ${i > 4 ? 'hidden sm:grid' : ''} ${i > 7 ? 'hidden md:grid' : ''}`}
                    >
                        {Array.from({ length: 7 }).map((_, j) => {
                            const isActivity = Math.random() > 0.4;
                            const colorClass = isActivity
                                ? (Math.random() > 0.7 ? 'bg-primary' : 'bg-primary/40')
                                : 'bg-zinc-800';

                            return (
                                <div
                                    key={j}
                                    className={`size-3 rounded-sm ${colorClass} hover:ring-2 hover:ring-white/20 transition-all cursor-default`}
                                />
                            );
                        })}
                    </div>
                ))}
            </div>
        </div>
    );
}
