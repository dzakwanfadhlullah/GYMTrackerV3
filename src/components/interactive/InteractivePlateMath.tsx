"use client";

import React, { useState, useMemo } from 'react';
import Icon from '@/components/ui/Icon';

/**
 * InteractivePlateMath Component
 * Calculates required plates for a given weight.
 */
export default function InteractivePlateMath() {
    const [weight, setWeight] = useState(80);
    const BAR_WEIGHT = 20;

    const plates = useMemo(() => {
        let remaining = Math.max(0, (weight - BAR_WEIGHT) / 2);
        const result: { type: number; color: string; width: string; height: string }[] = [];

        const specs = [
            { w: 20, color: "bg-blue-600 border-r border-blue-800", width: "w-6", height: "h-32" },
            { w: 10, color: "bg-green-600 border-r border-green-800", width: "w-4", height: "h-24" },
            { w: 5, color: "bg-yellow-500 border-r border-yellow-700", width: "w-3", height: "h-20" },
            { w: 2.5, color: "bg-zinc-300", width: "w-4", height: "h-16" },
            { w: 1.25, color: "bg-zinc-500", width: "w-2", height: "h-12" }
        ];

        for (const plate of specs) {
            while (remaining >= plate.w) {
                result.push({ type: plate.w, ...plate });
                remaining -= plate.w;
            }
        }
        return result;
    }, [weight]);

    const handleChange = (delta: number) => {
        setWeight(prev => Math.max(20, Math.min(300, prev + delta)));
    };

    return (
        <div className="h-full bg-card rounded-3xl p-6 border border-white/5 flex flex-col relative overflow-hidden group hover:border-white/10 transition-colors">
            <div className="flex justify-between items-start mb-4">
                <h3 className="text-lg font-bold text-white">Plate Math</h3>
                <div className="text-xs font-mono text-zinc-500">INTERACTIVE</div>
            </div>

            <div className="flex-1 flex flex-col items-center justify-center">
                <div className="flex items-center gap-1 mb-8 h-32 relative">
                    {/* Bar end */}
                    <div className="w-4 h-24 bg-zinc-600 rounded-l-sm" />
                    <div className="w-12 h-24 bg-zinc-400 rounded-sm" />

                    {/* Loaded plates */}
                    <div className="flex items-center gap-0.5 transition-all duration-300">
                        {plates.length === 0 && <div className="w-2 h-24 bg-transparent" />}
                        {plates.map((plate, idx) => (
                            <div
                                key={`${plate.type}-${idx}`}
                                className={`${plate.width} ${plate.height} ${plate.color} rounded-sm shadow-lg relative group-plate animate-in slide-in-from-left-2 fade-in duration-300`}
                            >
                                {plate.type >= 10 && (
                                    <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -rotate-90 text-[10px] font-bold text-black/50 whitespace-nowrap">
                                        {plate.type}kg
                                    </span>
                                )}
                            </div>
                        ))}
                    </div>
                    {/* Collar */}
                    <div className="w-2 h-24 bg-zinc-400 rounded-r-sm ml-1" />
                </div>

                <div className="text-center w-full">
                    <span className="text-zinc-500 text-xs uppercase tracking-widest">
                        Total Weight
                    </span>
                    <div className="flex items-center justify-center gap-4 mt-1">
                        <button
                            onClick={() => handleChange(-2.5)}
                            className="p-1 hover:bg-zinc-800 rounded-full text-zinc-500 hover:text-white transition active:scale-95"
                            aria-label="Decrease weight"
                        >
                            <Icon icon="solar:minus-circle-bold" className="size-6" />
                        </button>
                        <div className="text-2xl font-bold font-mono text-primary w-24 tabular-nums">
                            {weight} <span className="text-sm text-zinc-500">kg</span>
                        </div>
                        <button
                            onClick={() => handleChange(2.5)}
                            className="p-1 hover:bg-zinc-800 rounded-full text-zinc-500 hover:text-white transition active:scale-95"
                            aria-label="Increase weight"
                        >
                            <Icon icon="solar:add-circle-bold" className="size-6" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
